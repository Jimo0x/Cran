package com.oralix.cran;

import android.content.ClipData;
import android.content.Intent;
import android.net.Uri;
import android.provider.Settings;
import android.view.View;
import android.webkit.JavascriptInterface;

/** Fonctions Android offertes à la page. */
public class Bridge {
    private final MainActivity activity;

    Bridge(MainActivity activity) {
        this.activity = activity;
    }

    /** Garde l'écran allumé pendant une séance ou une analyse. */
    @JavascriptInterface
    public void awake(boolean on) {
        activity.runOnUiThread(new Awake(activity, on));
    }

    /** Ouvre la page de réglages de l'app, pour autoriser la caméra. */
    @JavascriptInterface
    public void settings() {
        activity.startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + activity.getPackageName())));
    }

    /** Lit un texte à voix haute ; un texte vide coupe la voix. */
    @JavascriptInterface
    public void speak(String text, String lang) {
        activity.speak(text, lang);
    }

    /** Séance en cours : fin du compte à rebours (0 = aucun), textes de la notification et de l'alerte. */
    @JavascriptInterface
    public void session(double end, String title, String text, String alert) {
        Intent i = new Intent(activity, SessionService.class);
        i.putExtra(SessionService.END, (long) end);
        i.putExtra(SessionService.TITLE, title);
        i.putExtra(SessionService.TEXT, text);
        i.putExtra(SessionService.ALERT, alert);
        try {
            activity.startForegroundService(i);
        } catch (RuntimeException e) {
            // Android refuse le démarrage en arrière-plan : la séance continue sans notification
        }
    }

    @JavascriptInterface
    public void endSession() {
        activity.stopService(new Intent(activity, SessionService.class));
    }

    @JavascriptInterface
    public void askNotifications() {
        activity.runOnUiThread(new AskNotifications(activity));
    }

    /** jours : bit 0 = lundi ; minutes depuis minuit ; dernier entraînement en millisecondes. */
    @JavascriptInterface
    public void remind(int days, int minutes, double last, String title, String text) {
        ReminderReceiver.prefs(activity).edit().putInt("days", days).putInt("minutes", minutes).putLong("last", (long) last).putString("title", title).putString("text", text).apply();
        ReminderReceiver.plan(activity);
    }

    private static class AskNotifications implements Runnable {
        private final MainActivity activity;

        AskNotifications(MainActivity activity) {
            this.activity = activity;
        }

        @Override
        public void run() {
            activity.askNotifications();
        }
    }

    /** Accorde les barres d'Android au mode clair ou sombre de la page. */
    @JavascriptInterface
    public void bars(boolean dark) {
        activity.runOnUiThread(new Bars(activity, dark));
    }

    private static class Bars implements Runnable {
        private final MainActivity activity;
        private final boolean dark;

        Bars(MainActivity activity, boolean dark) {
            this.activity = activity;
            this.dark = dark;
        }

        @Override
        public void run() {
            activity.getWindow().setStatusBarColor(dark ? 0xFF12181E : 0xFFF4F6F8);
            activity.getWindow().setNavigationBarColor(dark ? 0xFF1B232B : 0xFFFFFFFF);
            activity.getWindow().getDecorView().setSystemUiVisibility(dark ? 0 : View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        }
    }

    @JavascriptInterface
    public String version() {
        return Updater.version(activity);
    }

    /** Demande la dernière version publiée ; la réponse arrive dans updateInfo(). */
    @JavascriptInterface
    public void checkUpdate() {
        activity.updater.check();
    }

    /** Télécharge puis installe une version ; les étapes arrivent dans updateState(). */
    @JavascriptInterface
    public void update(String url, String sha, String version) {
        activity.runOnUiThread(new Update(activity, url, sha));
    }

    private static class Update implements Runnable {
        private final MainActivity activity;
        private final String url, sha;

        Update(MainActivity activity, String url, String sha) {
            this.activity = activity;
            this.url = url;
            this.sha = sha;
        }

        @Override
        public void run() {
            activity.updater.start(url, sha);
        }
    }

    @JavascriptInterface
    public void share(String title, String text) {
        Intent send = new Intent(Intent.ACTION_SEND);
        send.setType("text/plain");
        send.putExtra(Intent.EXTRA_SUBJECT, title);
        send.putExtra(Intent.EXTRA_TITLE, title);
        send.putExtra(Intent.EXTRA_TEXT, text);
        activity.startActivity(Intent.createChooser(send, title));
    }

    /** Partage une image PNG (en base64) avec l'application choisie. */
    @JavascriptInterface
    public void shareImage(String png, String text) {
        try (java.io.OutputStream out = new java.io.FileOutputStream(ShareProvider.file(activity))) {
            out.write(java.util.Base64.getDecoder().decode(png));
        } catch (java.io.IOException | IllegalArgumentException e) {
            return;
        }
        Uri uri = ShareProvider.uri(activity);
        Intent send = new Intent(Intent.ACTION_SEND);
        send.setType("image/png");
        send.putExtra(Intent.EXTRA_STREAM, (android.os.Parcelable) uri);
        send.putExtra(Intent.EXTRA_TEXT, text);
        send.setClipData(ClipData.newRawUri("Cran", uri));   // l'aperçu et l'application choisie peuvent lire l'image
        send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        activity.startActivity(Intent.createChooser(send, text));
    }

    @JavascriptInterface
    public void save(String name, String text) {
        activity.runOnUiThread(new Save(activity, name, text));
    }

    private static class Save implements Runnable {
        private final MainActivity activity;
        private final String name, text;

        Save(MainActivity activity, String name, String text) {
            this.activity = activity;
            this.name = name;
            this.text = text;
        }

        @Override
        public void run() {
            activity.saveFile(name, text);
        }
    }

    private static class Awake implements Runnable {
        private final MainActivity activity;
        private final boolean on;

        Awake(MainActivity activity, boolean on) {
            this.activity = activity;
            this.on = on;
        }

        @Override
        public void run() {
            activity.web.setKeepScreenOn(on);
        }
    }
}
