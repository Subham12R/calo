import { useEffect } from "react";
import { Pressable, Text } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming } from "react-native-reanimated";

import { Glass } from "@/components/common/Glass";
import { colors } from "@/constants/colors";
import { radius } from "@/constants/radius";

interface RemainingCaloriesProps {
  value: number;
  onPress?: () => void;
}

export function RemainingCalories({ value, onPress }: RemainingCaloriesProps) {
  const scale = useSharedValue(1);

  useEffect(() => {
    scale.value = withSequence(withTiming(1.08, { duration: 120 }), withTiming(1, { duration: 180 }));
  }, [value, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[{ borderRadius: radius.full }, animatedStyle]}>
      <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel="Home" className="active:opacity-60">
        <Glass
          style={{
            height: 56,
            minWidth: 108,
            borderRadius: radius.full,
            alignItems: "center",
            justifyContent: "center",
            paddingHorizontal: 18,
           
            shadowOpacity: 0.04,
            shadowRadius: 12,
            shadowOffset: { width: 0, height: 4 },
          }}
        >
          <Text style={{ fontSize: 17, fontWeight: "600", color: colors.accentStrong }}>{Math.round(value)} kcal</Text>
        </Glass>
      </Pressable>
    </Animated.View>
  );
}
