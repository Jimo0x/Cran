package com.oralix.cran;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInstaller;

/** Réponses d'Android pendant l'installation d'une mise à jour. */
public class UpdateReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        int status = i.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);
        if (status == PackageInstaller.STATUS_PENDING_USER_ACTION) {
            Intent confirm = (Intent) i.getParcelableExtra(Intent.EXTRA_INTENT);
            if (confirm != null) c.startActivity(confirm.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
            return;
        }
        MainActivity a = MainActivity.current;
        if (a == null || status == PackageInstaller.STATUS_SUCCESS) return;
        String name = "bad";
        if (status == PackageInstaller.STATUS_FAILURE_ABORTED) name = "cancel";
        else if (status == PackageInstaller.STATUS_FAILURE_STORAGE) name = "space";
        else if (status == PackageInstaller.STATUS_FAILURE_CONFLICT || status == PackageInstaller.STATUS_FAILURE_INCOMPATIBLE) name = "sign";
        a.js("updateState('" + name + "',0)");
    }
}
