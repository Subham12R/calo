import { Platform } from "react-native";
import { Storage } from "expo-sqlite/kv-store";

export function storageGet(key: string): string | undefined {
  if (Platform.OS === "web") {
    return typeof localStorage === "undefined" ? undefined : (localStorage.getItem(key) ?? undefined);
  }
  return Storage.getItemSync(key) ?? undefined;
}

export function storageSet(key: string, value: string) {
  if (Platform.OS === "web") {
    if (typeof localStorage !== "undefined") localStorage.setItem(key, value);
    return;
  }
  Storage.setItemSync(key, value);
}

export function storageRemove(key: string) {
  if (Platform.OS === "web") {
    if (typeof localStorage !== "undefined") localStorage.removeItem(key);
    return;
  }
  Storage.removeItemSync(key);
}
