package com.oralix.cran;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.MediaStore;
import android.speech.tts.TextToSpeech;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import java.io.IOException;
import java.io.OutputStream;
import java.util.Locale;

/** Écran unique : une WebView qui charge l'application embarquée dans les assets. */
public class MainActivity extends Activity implements TextToSpeech.OnInitListener {
    static final String HOST = "appassets.androidplatform.net";
    private static final int REQ_CAMERA = 1, REQ_FILE = 2, REQ_SAVE = 3, REQ_NOTIFY = 4;
    static volatile boolean visible;
    static volatile MainActivity current;

    WebView web;
    final Updater updater = new Updater(this);
    private PermissionRequest pendingCamera;
    private ValueCallback<Uri[]> pendingFile;
    private String pendingSave;
    private Uri shot;
    private TextToSpeech voice;
    private volatile boolean voiceReady;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        current = this;
        voice = new TextToSpeech(getApplicationContext(), this);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.setWebViewClient(new Client(this));
        web.setWebChromeClient(new Chrome(this));
        web.addJavascriptInterface(new Bridge(this), "Native");
        setContentView(web);
        ReminderReceiver.plan(this);
        web.loadUrl("https://" + HOST + "/index.html");
    }

    @Override
    public void onInit(int status) {
        voiceReady = status == TextToSpeech.SUCCESS;
    }

    void speak(String text, String lang) {
        if (!voiceReady) return;
        if (text.isEmpty()) {
            voice.stop();
            return;
        }
        voice.setLanguage(new Locale(lang));
        voice.speak(text, TextToSpeech.QUEUE_FLUSH, null, "cran");
    }

    /** Android 13 et plus : les notifications demandent un accord. */
    void askNotifications() {
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[] {"android.permission.POST_NOTIFICATIONS"}, REQ_NOTIFY);
        }
    }

    /** La page demande la caméra : accordée seulement à l'app elle-même, et à la vidéo seule. */
    void askCamera(PermissionRequest request) {
        boolean video = false;
        for (String r : request.getResources()) {
            if (PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(r)) video = true;
        }
        if (!video || !HOST.equals(request.getOrigin().getHost())) {
            request.deny();
            return;
        }
        if (checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) {
            grant(request);
        } else {
            pendingCamera = request;
            requestPermissions(new String[] {Manifest.permission.CAMERA}, REQ_CAMERA);
        }
    }

    private static void grant(PermissionRequest request) {
        request.grant(new String[] {PermissionRequest.RESOURCE_VIDEO_CAPTURE});
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(code, permissions, results);
        if (code != REQ_CAMERA || pendingCamera == null) return;
        PermissionRequest request = pendingCamera;
        pendingCamera = null;
        if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED) grant(request);
        else request.deny();
    }

    boolean chooseFile(ValueCallback<Uri[]> callback, WebChromeClient.FileChooserParams params) {
        if (pendingFile != null) pendingFile.onReceiveValue(null);
        pendingFile = callback;
        try {
            Intent pick = params.createIntent();
            if (params.isCaptureEnabled() && Build.VERSION.SDK_INT >= 29) {
                shot = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, new ContentValues());
                if (shot != null) {
                    pick = new Intent(MediaStore.ACTION_IMAGE_CAPTURE);
                    pick.putExtra(MediaStore.EXTRA_OUTPUT, shot);
                }
            }
            startActivityForResult(pick, REQ_FILE);
            return true;
        } catch (RuntimeException e) {
            pendingFile = null;
            shot = null;
            return false;
        }
    }

    @Override
    protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        if (code == REQ_SAVE) {
            if (result == RESULT_OK && data != null && data.getData() != null && pendingSave != null) write(data.getData(), pendingSave);
            pendingSave = null;
            return;
        }
        if (code != REQ_FILE || pendingFile == null) return;
        if (shot != null) {
            Uri photo = shot;
            shot = null;
            if (result != RESULT_OK) getContentResolver().delete(photo, null, null);
            pendingFile.onReceiveValue(result == RESULT_OK ? new Uri[] {photo} : null);
        } else {
            pendingFile.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
        }
        pendingFile = null;
    }

    /** Enregistre une copie des données dans un fichier choisi par l'utilisateur. */
    void saveFile(String name, String text) {
        Intent create = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        create.addCategory(Intent.CATEGORY_OPENABLE);
        create.setType("application/json");
        create.putExtra(Intent.EXTRA_TITLE, name);
        try {
            pendingSave = text;
            startActivityForResult(create, REQ_SAVE);
        } catch (ActivityNotFoundException e) {
            pendingSave = null;
            saved(false);
        }
    }

    private void write(Uri uri, String text) {
        try (OutputStream out = getContentResolver().openOutputStream(uri)) {
            out.write(text.getBytes("UTF-8"));
            saved(true);
        } catch (IOException e) {
            saved(false);
        }
    }

    /** Exécute du code dans la page, depuis n'importe quel fil. */
    void js(String code) {
        runOnUiThread(new Js(this, code));
    }

    private static class Js implements Runnable {
        private final MainActivity activity;
        private final String code;

        Js(MainActivity activity, String code) {
            this.activity = activity;
            this.code = code;
        }

        @Override
        public void run() {
            if (current == activity) activity.web.evaluateJavascript(code, null);
        }
    }

    private void saved(boolean ok) {
        web.evaluateJavascript("savedFile(" + ok + ")", null);
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onPause() {
        super.onPause();
        visible = false;
        if (!SessionService.running) web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        visible = true;
        web.onResume();
        updater.resume();
    }

    @Override
    protected void onDestroy() {
        if (current == this) current = null;
        stopService(new Intent(this, SessionService.class));
        voice.shutdown();
        web.destroy();
        super.onDestroy();
    }
}
