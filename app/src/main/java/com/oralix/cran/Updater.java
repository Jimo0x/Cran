package com.oralix.cran;

import android.app.PendingIntent;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageInstaller;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.util.Base64;
import java.util.Locale;

/**
 * Met à jour l'application par-dessus elle-même, à partir des versions publiées sur GitHub.
 * Android vérifie en plus que le fichier porte la même signature que l'application installée.
 */
class Updater {
    static final String LATEST = "https://api.github.com/repos/Jimo0x/cran/releases/latest";
    private static final String FILES = "https://github.com/jimo0x/cran/releases/download/";

    private final MainActivity activity;
    private volatile boolean busy;
    private String url, sha;
    private boolean waiting;

    Updater(MainActivity activity) {
        this.activity = activity;
    }

    static boolean trusted(String url) {
        return url != null && url.toLowerCase(Locale.ROOT).startsWith(FILES) && !url.contains("..");
    }

    static String version(MainActivity a) {
        try {
            return a.getPackageManager().getPackageInfo(a.getPackageName(), 0).versionName;
        } catch (PackageManager.NameNotFoundException e) {
            return "0";
        }
    }

    void check() {
        new Thread(new Check(this)).start();
    }

    /** L'autorisation d'installer est demandée avant le téléchargement, pour ne rien télécharger pour rien. */
    void start(String url, String sha) {
        if (busy) return;
        if (!trusted(url)) {
            state("bad", 0);
            return;
        }
        this.url = url;
        this.sha = sha;
        if (!activity.getPackageManager().canRequestPackageInstalls()) {
            waiting = true;
            state("allow", 0);
            activity.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + activity.getPackageName())));
            return;
        }
        waiting = false;
        busy = true;
        new Thread(new Fetch(this)).start();
    }

    /** Retour des réglages : on enchaîne si l'autorisation a été donnée. */
    void resume() {
        if (waiting && activity.getPackageManager().canRequestPackageInstalls()) start(url, sha);
    }

    void state(String name, int percent) {
        activity.js("updateState('" + name + "'," + percent + ")");
    }

    static HttpURLConnection open(String address) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(address).openConnection();
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        c.setRequestProperty("User-Agent", "Cran");
        return c;
    }

    static String read(String address) throws IOException {
        HttpURLConnection c = open(address);
        c.setRequestProperty("Accept", "application/vnd.github+json");
        try {
            if (c.getResponseCode() != 200) throw new IOException("HTTP " + c.getResponseCode());
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] b = new byte[8192];
            try (InputStream in = c.getInputStream()) {
                for (int n; (n = in.read(b)) > 0 && out.size() < 1 << 20; ) out.write(b, 0, n);
            }
            return Base64.getEncoder().encodeToString(out.toByteArray());
        } finally {
            c.disconnect();
        }
    }

    interface Progress {
        void at(int percent);
    }

    /** Télécharge dans `to` et rend l'empreinte SHA-256 du fichier. */
    static String download(String address, File to, Progress progress) throws IOException, GeneralSecurityException {
        HttpURLConnection c = open(address);
        try {
            if (c.getResponseCode() != 200) throw new IOException("HTTP " + c.getResponseCode());
            long total = c.getContentLengthLong(), done = 0;
            int last = -1;
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] b = new byte[65536];
            try (InputStream in = c.getInputStream(); OutputStream out = new FileOutputStream(to)) {
                for (int n; (n = in.read(b)) > 0; ) {
                    out.write(b, 0, n);
                    md.update(b, 0, n);
                    done += n;
                    int p = total > 0 ? (int) (done * 100 / total) : 0;
                    if (p != last) progress.at(last = p);
                }
            }
            if (total > 0 && done != total) throw new IOException("fichier incomplet");
            StringBuilder hex = new StringBuilder();
            for (byte x : md.digest()) hex.append(String.format("%02x", x));
            return hex.toString();
        } finally {
            c.disconnect();
        }
    }

    private void fetch() {
        File apk = new File(activity.getCacheDir(), "update.apk");
        try {
            String got = download(url, apk, new Show(this));
            PackageInfo p = activity.getPackageManager().getPackageArchiveInfo(apk.getPath(), 0);
            if (!sha.isEmpty() && !sha.equalsIgnoreCase(got) || p == null || !activity.getPackageName().equals(p.packageName)) {
                state("bad", 0);
            } else {
                state("install", 0);
                install(apk);
            }
        } catch (IOException e) {
            state(apk.getParentFile().getUsableSpace() < 80L << 20 ? "space" : "net", 0);
        } catch (GeneralSecurityException | RuntimeException e) {
            state("bad", 0);
        } finally {
            apk.delete();
            busy = false;
        }
    }

    private void install(File apk) throws IOException {
        PackageInstaller installer = activity.getPackageManager().getPackageInstaller();
        PackageInstaller.SessionParams params = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
        params.setAppPackageName(activity.getPackageName());
        params.setSize(apk.length());
        // Android 12 et plus : après une première mise à jour faite par Cran, la confirmation peut être évitée
        if (Build.VERSION.SDK_INT >= 31) params.setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED);
        int id = installer.createSession(params);
        try (PackageInstaller.Session session = installer.openSession(id)) {
            try (InputStream in = new FileInputStream(apk); OutputStream out = session.openWrite("cran.apk", 0, apk.length())) {
                byte[] b = new byte[65536];
                for (int n; (n = in.read(b)) > 0; ) out.write(b, 0, n);
                session.fsync(out);
            }
            int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
            session.commit(PendingIntent.getBroadcast(activity, id, new Intent(activity, UpdateReceiver.class), flags).getIntentSender());
        }
    }

    private static class Check implements Runnable {
        private final Updater u;

        Check(Updater u) {
            this.u = u;
        }

        @Override
        public void run() {
            String body = "";
            try {
                body = read(LATEST);
            } catch (IOException | RuntimeException e) {
                // pas de réseau : la page affiche un message si la demande venait de l'utilisateur
            }
            u.activity.js("updateInfo('" + body + "')");
        }
    }

    private static class Fetch implements Runnable {
        private final Updater u;

        Fetch(Updater u) {
            this.u = u;
        }

        @Override
        public void run() {
            u.fetch();
        }
    }

    private static class Show implements Progress {
        private final Updater u;

        Show(Updater u) {
            this.u = u;
        }

        @Override
        public void at(int percent) {
            u.state("down", percent);
        }
    }
}
