package com.oralix.cran;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.VibrationEffect;
import android.os.Vibrator;

/** Garde la séance active hors de l'app : compte à rebours dans la notification, puis alerte. */
public class SessionService extends Service implements Runnable {
    static final String END = "end", TITLE = "title", TEXT = "text", ALERT = "alert";
    private static final int ONGOING = 1, ALARM = 2;
    private static final int SPECIAL_USE = 1 << 30;
    static volatile boolean running;

    private final Handler handler = new Handler(Looper.getMainLooper());
    private String alert = "", title = "";

    /** Crée les deux canaux : discret pour la séance, sonore pour les alertes et rappels. */
    static void channels(Context c) {
        NotificationManager m = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        m.createNotificationChannel(new NotificationChannel("session", "Cran", NotificationManager.IMPORTANCE_LOW));
        NotificationChannel loud = new NotificationChannel("alert", "Cran +", NotificationManager.IMPORTANCE_HIGH);
        loud.enableVibration(true);
        m.createNotificationChannel(loud);
    }

    static Notification.Builder builder(Context c, String channel, String title, String text) {
        Intent open = new Intent(c, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return new Notification.Builder(c, channel)
                .setSmallIcon(c.getResources().getIdentifier("ic_stat", "drawable", c.getPackageName()))
                .setContentTitle(title)
                .setContentText(text)
                .setContentIntent(PendingIntent.getActivity(c, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));
    }

    @Override
    public int onStartCommand(Intent i, int flags, int id) {
        running = true;
        channels(this);
        long end = i == null ? 0 : i.getLongExtra(END, 0);
        title = i == null ? "Cran" : i.getStringExtra(TITLE);
        alert = i == null ? "" : i.getStringExtra(ALERT);
        Notification.Builder b = builder(this, "session", title, i == null ? "" : i.getStringExtra(TEXT)).setOngoing(true).setOnlyAlertOnce(true);
        long left = end - System.currentTimeMillis();
        if (left > 0) b.setWhen(end).setShowWhen(true).setUsesChronometer(true).setChronometerCountDown(true);
        else b.setShowWhen(false);
        if (Build.VERSION.SDK_INT >= 34) startForeground(ONGOING, b.build(), SPECIAL_USE);
        else startForeground(ONGOING, b.build());
        handler.removeCallbacks(this);
        manager().cancel(ALARM);
        if (left > 0) handler.postDelayed(this, left);
        return START_NOT_STICKY;
    }

    /** Fin du compte à rebours : on n'alerte que si l'app n'est pas à l'écran, car elle sonne déjà elle-même. */
    @Override
    public void run() {
        if (MainActivity.visible) return;
        manager().notify(ALARM, builder(this, "alert", alert, title).setAutoCancel(true).setTimeoutAfter(60000).build());
        Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
        if (v != null) v.vibrate(VibrationEffect.createWaveform(new long[] {0, 300, 150, 300}, -1));
    }

    private NotificationManager manager() {
        return (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
    }

    @Override
    public void onTaskRemoved(Intent i) {
        stopSelf();
    }

    @Override
    public void onDestroy() {
        running = false;
        handler.removeCallbacks(this);
        manager().cancel(ALARM);
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent i) {
        return null;
    }
}
