package com.citydetective.app;

import android.content.Context;
import android.content.SharedPreferences;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "WidgetBridge")
public class WidgetBridgePlugin extends Plugin {

    @PluginMethod
    public void updateWidget(PluginCall call) {
        Integer streak = call.getInt("streak", 0);
        String subtitle = call.getString("subtitle", "Next case is waiting!");
        String cta = call.getString("cta", "Play");

        Context context = getContext();
        SharedPreferences prefs = context.getSharedPreferences("city_detective_widget", Context.MODE_PRIVATE);

        prefs.edit()
            .putString("streak", String.valueOf(streak))
            .putString("subtitle", subtitle)
            .putString("cta", cta)
            .apply();

        CityDetectiveWidgetProvider.updateAllWidgets(context);

        call.resolve();
    }
}
