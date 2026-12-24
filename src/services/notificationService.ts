import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { t } from './i18nService';
import { LocaleCode } from '../types/i18n';

/**
 * Notification Service handles scheduled owl reminders and android widget bridging.
 * Guards all native calls behind isNativePlatform() to prevent web crash.
 */
export const notificationService = {
  async requestNotificationPermission(): Promise<boolean> {
    if (!Capacitor.isNativePlatform()) return false;
    try {
      const status = await LocalNotifications.requestPermissions();
      return status.display === 'granted';
    } catch (e) {
      console.error('Notification permission error:', e);
      return false;
    }
  },

  async scheduleOwlReminders(locale: LocaleCode, opts: { hasAbandoned: boolean; nodeTitle?: string; heartsFullInMs?: number }): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;

    try {
      await this.cancelOwlReminders();

      const notifications: any[] = [];

      // 101: Unfinished Level Reminder (+2h)
      if (opts.hasAbandoned && opts.nodeTitle) {
        notifications.push({
          id: 101,
          title: t(locale, 'notifUnfinishedTitle'),
          body: t(locale, 'notifUnfinishedBody'),
          schedule: { at: new Date(Date.now() + 2 * 60 * 60 * 1000) },
        });
      }

      // 102: Daily Streak Reminder (20:00 tomorrow or today)
      const now = new Date();
      const tomorrow = new Date();
      tomorrow.setHours(20, 0, 0, 0);
      if (now.getHours() >= 20) tomorrow.setDate(tomorrow.getDate() + 1);

      notifications.push({
        id: 102,
        title: t(locale, 'notifDailyTitle'),
        body: t(locale, 'notifDailyBody'),
        schedule: { at: tomorrow },
      });

      // 103: Hearts Full Reminder
      if (opts.heartsFullInMs && opts.heartsFullInMs > 60000) {
        notifications.push({
          id: 103,
          title: t(locale, 'notifHeartsTitle'),
          body: t(locale, 'notifHeartsBody'),
          schedule: { at: new Date(Date.now() + opts.heartsFullInMs) },
        });
      }

      await LocalNotifications.schedule({ notifications });
    } catch (e) {
      console.error('Scheduling reminders failed:', e);
    }
  },

  async cancelOwlReminders(): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;
    try {
      // Using IDs as described in capacitor documentation for cancellation
      await LocalNotifications.cancel({ notifications: [{ id: 101 }, { id: 102 }, { id: 103 }] });
    } catch (e) {
      console.error('Cancel reminders failed:', e);
    }
  },

  async sendTestNotification(locale: LocaleCode): Promise<'native' | 'web_fallback'> {
    if (!Capacitor.isNativePlatform()) return 'web_fallback';

    try {
      await LocalNotifications.schedule({
        notifications: [{
          id: 999,
          title: t(locale, 'notifTestTitle'),
          body: t(locale, 'notifTestBody'),
          schedule: { at: new Date(Date.now() + 5000) },
        }]
      });
      return 'native';
    } catch (e) {
      console.error('Test notification failed:', e);
      return 'web_fallback';
    }
  },

  async syncAndroidWidget(data: { streak: number; subtitle: string; cta: string }): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;
    try {
      const plugins = (Capacitor as any).Plugins;
      const WidgetBridge = plugins?.WidgetBridge;
      if (WidgetBridge?.updateWidget) {
        await WidgetBridge.updateWidget(data);
      }
    } catch (e) {
      console.warn('Widget sync failed:', e);
    }
  },
};
