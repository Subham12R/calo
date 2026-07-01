import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";

const LABEL = "Thinking…";
const TEXT_STYLE = { fontSize: 17, fontWeight: "600" as const, letterSpacing: 0.2, color: "#9CA3AF" };
const SWEEP_WIDTH = 70;

export function AITyping() {
  const translateX = useSharedValue(-SWEEP_WIDTH);

  useEffect(() => {
    translateX.value = withRepeat(withTiming(160, { duration: 1100, easing: Easing.linear }), -1, false);
  }, [translateX]);

  const sweepStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View style={{ alignSelf: "flex-start", overflow: "hidden" }}>
      <Text style={TEXT_STYLE}>{LABEL}</Text>
      <Animated.View style={[{ position: "absolute", top: 0, bottom: 0, width: SWEEP_WIDTH }, sweepStyle]}>
        <LinearGradient
          colors={["transparent", "rgba(255,255,255,0.85)", "transparent"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
    </View>
  );
}
