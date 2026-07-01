import { storageGet, storageRemove, storageSet } from "@/lib/mmkv";

export function getItem<T>(key: string): T | undefined {
  const raw = storageGet(key);
  if (!raw) return undefined;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return undefined;
  }
}

export function setItem<T>(key: string, value: T) {
  storageSet(key, JSON.stringify(value));
}

export function removeItem(key: string) {
  storageRemove(key);
}
