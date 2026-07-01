import Constants from "expo-constants";
import { Platform } from "react-native";

export function getApiBaseUrl(): string {
  if (Platform.OS === "web") return "";

  const explicit = process.env.EXPO_PUBLIC_API_BASE_URL;
  if (explicit) return explicit;

  const hostUri = Constants.expoConfig?.hostUri;
  return hostUri ? `http://${hostUri}` : "";
}
