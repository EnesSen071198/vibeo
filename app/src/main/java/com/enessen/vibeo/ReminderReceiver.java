package com.enessen.vibeo;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Shows the daily reminder and re-arms it; also re-arms it after the phone restarts. */
public class ReminderReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        String a = i.getAction();
        if (Reminders.ACTION.equals(a)) {
            Reminders.notify(c);
            Reminders.schedule(c);
        } else if (Intent.ACTION_BOOT_COMPLETED.equals(a)) {
            Reminders.schedule(c);
        }
    }
}
