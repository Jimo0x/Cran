package com.oralix.cran;

import android.content.Intent;
import android.net.Uri;
import android.provider.Settings;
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

    @JavascriptInterface
    public void share(String title, String text) {
        Intent send = new Intent(Intent.ACTION_SEND);
        send.setType("text/plain");
        send.putExtra(Intent.EXTRA_SUBJECT, title);
        send.putExtra(Intent.EXTRA_TITLE, title);
        send.putExtra(Intent.EXTRA_TEXT, text);
        activity.startActivity(Intent.createChooser(send, title));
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
