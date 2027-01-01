package com.oralix.cran;

import android.app.AlarmManager;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import java.util.Calendar;

/** Rappel de séance : un seul par jour choisi, et aucun si la séance du jour est déjà faite. */
public class ReminderReceiver extends BroadcastReceiver {
    private static final String FIRE = "com.oralix.cran.REMIND";

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences("reminder", Context.MODE_PRIVATE);
    }

    /** jours : bit 0 = lundi ... bit 6 = dimanche ; 0 coupe les rappels. */
    static void plan(Context c) {
        SharedPreferences p = prefs(c);
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        PendingIntent pi = PendingIntent.getBroadcast(c, 0, new Intent(c, ReminderReceiver.class).setAction(FIRE), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        am.cancel(pi);
        int days = p.getInt("days", 0);
        if (days == 0) return;
        Calendar at = Calendar.getInstance();
        at.set(Calendar.HOUR_OF_DAY, p.getInt("minutes", 1080) / 60);
        at.set(Calendar.MINUTE, p.getInt("minutes", 1080) % 60);
        at.set(Calendar.SECOND, 0);
        for (int i = 0; i < 8; i++) {
            int day = (at.get(Calendar.DAY_OF_WEEK) + 5) % 7;
            if ((days >> day & 1) == 1 && at.getTimeInMillis() > System.currentTimeMillis() + 1000) break;
            at.add(Calendar.DAY_OF_YEAR, 1);
        }
        am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at.getTimeInMillis(), pi);
    }

    private static String text(Context c, String name) {
        return c.getString(c.getResources().getIdentifier(name, "string", c.getPackageName()));
    }

    private static boolean doneToday(SharedPreferences p) {
        Calendar a = Calendar.getInstance(), b = Calendar.getInstance();
        b.setTimeInMillis(p.getLong("last", 0));
        return a.get(Calendar.YEAR) == b.get(Calendar.YEAR) && a.get(Calendar.DAY_OF_YEAR) == b.get(Calendar.DAY_OF_YEAR);
    }

    @Override
    public void onReceive(Context c, Intent i) {
        SharedPreferences p = prefs(c);
        if (Intent.ACTION_MY_PACKAGE_REPLACED.equals(i.getAction())) {
            SessionService.channels(c);
            ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).notify(4, SessionService.builder(c, "alert", text(c, "updated"), text(c, "updated_text")).setAutoCancel(true).build());
        }
        if (FIRE.equals(i.getAction()) && !doneToday(p) && !MainActivity.visible) {
            SessionService.channels(c);
            ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).notify(3, SessionService.builder(c, "alert", p.getString("title", "Cran"), p.getString("text", "")).setAutoCancel(true).build());
        }
        plan(c);
    }
}
