import { useCallback } from "react";

import { useProfile, useUpdateProfile } from "@/features/profile/hooks";
import { cancelMealReminders, requestNotificationPermission, scheduleMealReminders } from "@/services/notifications";

export function useNotificationsEnabled() {
  const profile = useProfile();
  const updateProfile = useUpdateProfile();

  const setEnabled = useCallback(
    async (enabled: boolean) => {
      if (enabled) {
        const granted = await requestNotificationPermission();
        if (!granted) return;
        await scheduleMealReminders();
      } else {
        await cancelMealReminders();
      }
      updateProfile({ notificationsEnabled: enabled });
    },
    [updateProfile],
  );

  return [profile.notificationsEnabled, setEnabled] as const;
}
