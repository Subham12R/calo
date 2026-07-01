import { useCallback, useSyncExternalStore } from "react";

import { profileStore } from "@/features/profile/store";
import type { AISettings, UserGoals, UserProfile } from "@/types/user";

export function useProfile(): UserProfile {
  return useSyncExternalStore(profileStore.subscribe, profileStore.getSnapshot, profileStore.getSnapshot);
}

export function useUpdateProfile() {
  return useCallback((updates: Partial<UserProfile>) => profileStore.update(updates), []);
}

export function useUpdateGoals() {
  return useCallback((updates: Partial<UserGoals>) => profileStore.updateGoals(updates), []);
}

export function useUpdateAISettings() {
  return useCallback((updates: Partial<AISettings>) => profileStore.updateAISettings(updates), []);
}

export function useResetProfile() {
  return useCallback(() => profileStore.reset(), []);
}
