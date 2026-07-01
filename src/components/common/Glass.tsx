import type { ReactNode } from "react";
import { Platform, View, type ViewStyle } from "react-native";
import { GlassView, isLiquidGlassAvailable } from "expo-glass-effect";

import { colors } from "@/constants/colors";

interface GlassProps {
  style?: ViewStyle;
  tintColor?: string;
  children?: ReactNode;
}

export function Glass({ style, tintColor, children }: GlassProps) {
  if (Platform.OS === "ios" && isLiquidGlassAvailable()) {
    return (
      <GlassView glassEffectStyle="regular" tintColor={tintColor} style={style}>
        {children}
      </GlassView>
    );
  }

  return (
    <View
      style={[
        {
          backgroundColor: colors.pill.background,
          borderWidth: 2,
          borderColor: colors.pill.border,
          overflow: "hidden",
        },
        Platform.OS === "web" ? ({ backdropFilter: "blur(5px) saturate(180%)" } as ViewStyle) : null,
        style,
      ]}
    >
      {children}
    </View>
  );
}
