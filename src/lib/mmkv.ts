import { Platform } from "react-native";
import { createMMKV } from "react-native-mmkv";

const storage = Platform.OS === "web" ? null : createMMKV({ id: "calo-storage" });

export function storageGet(key: string): string | undefined {
  if (Platform.OS === "web") {
    return typeof localStorage === "undefined" ? undefined : (localStorage.getItem(key) ?? undefined);
  }
  return storage?.getString(key);
}

export function storageSet(key: string, value: string) {
  if (Platform.OS === "web") {
    if (typeof localStorage !== "undefined") localStorage.setItem(key, value);
    return;
  }
  storage?.set(key, value);
}

export function storageRemove(key: string) {
  if (Platform.OS === "web") {
    if (typeof localStorage !== "undefined") localStorage.removeItem(key);
    return;
  }
  storage?.remove(key);
}
