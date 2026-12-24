package com.citydetective.app;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.PendingIntent;
import android.content.SharedPreferences;
import android.widget.RemoteViews;

public class CityDetectiveWidgetProvider extends AppWidgetProvider {

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        updateAllWidgets(context);
    }

    public static void updateAllWidgets(Context context) {
        AppWidgetManager appWidgetManager = AppWidgetManager.getInstance(context);
        int[] appWidgetIds = appWidgetManager.getAppWidgetIds(new ComponentName(context, CityDetectiveWidgetProvider.class));

        SharedPreferences prefs = context.getSharedPreferences("city_detective_widget", Context.MODE_PRIVATE);
        String streak = prefs.getString("streak", "0");
        String subtitle = prefs.getString("subtitle", "Next case is waiting!");
        String cta = prefs.getString("cta", "Play");

        Intent launchIntent = context.getPackageManager().getLaunchIntentForPackage(context.getPackageName());
        PendingIntent pendingIntent = PendingIntent.getActivity(
            context,
            0,
            launchIntent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        for (int appWidgetId : appWidgetIds) {
            RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_city_detective);

            views.setTextViewText(R.id.widget_streak, "🔥 " + streak);
            views.setTextViewText(R.id.widget_subtitle, subtitle);
            views.setTextViewText(R.id.widget_cta, cta);

            views.setOnClickPendingIntent(R.id.widget_root, pendingIntent);
            views.setOnClickPendingIntent(R.id.widget_cta, pendingIntent);

            appWidgetManager.updateAppWidget(appWidgetId, views);
        }
    }
}
