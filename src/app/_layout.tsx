import { Stack } from "expo-router";

import { SafeAreaProvider } from "@/providers/SafeAreaProvider";

import "./global.css";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaProvider>
  );
}

