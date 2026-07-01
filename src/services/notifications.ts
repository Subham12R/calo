import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

import { BREAKFAST_COPY, DINNER_COPY, LUNCH_COPY, pickRandom } from "@/features/notifications/copy";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const REMINDER_IDS = {
  breakfast: "calo-breakfast",
  lunch: "calo-lunch",
  dinner: "calo-dinner",
} as const;

export async function requestNotificationPermission(): Promise<boolean> {
  if (Platform.OS === "web") return false;

  const existing = await Notifications.getPermissionsAsync();
  if (existing.granted) return true;

  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

export async function scheduleMealReminders(): Promise<void> {
  if (Platform.OS === "web") return;

  await cancelMealReminders();

  const reminders = [
    { id: REMINDER_IDS.breakfast, hour: 9, minute: 0, copy: pickRandom(BREAKFAST_COPY) },
    { id: REMINDER_IDS.lunch, hour: 13, minute: 0, copy: pickRandom(LUNCH_COPY) },
    { id: REMINDER_IDS.dinner, hour: 19, minute: 30, copy: pickRandom(DINNER_COPY) },
  ];

  await Promise.all(
    reminders.map((reminder) =>
      Notifications.scheduleNotificationAsync({
        identifier: reminder.id,
        content: {
          title: reminder.copy.title,
          body: reminder.copy.body,
          sound: Platform.OS === "ios" ? "default" : undefined,
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DAILY,
          hour: reminder.hour,
          minute: reminder.minute,
        },
      }),
    ),
  );
}

export async function cancelMealReminders(): Promise<void> {
  if (Platform.OS === "web") return;
  await Promise.all(Object.values(REMINDER_IDS).map((id) => Notifications.cancelScheduledNotificationAsync(id)));
}
