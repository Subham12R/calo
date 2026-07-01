import { useEffect, useRef } from "react";
import { Flame } from "lucide-react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withSpring } from "react-native-reanimated";

import { Icon } from "@/components/common/Icon";
import { colors } from "@/constants/colors";

interface StreakFlameProps {
  streak: number;
  size?: number;
}

export function StreakFlame({ streak, size = 18 }: StreakFlameProps) {
  const scale = useSharedValue(1);
  const previousStreak = useRef(streak);

  useEffect(() => {
    const justStarted = previousStreak.current === 0 && streak > 0;
    previousStreak.current = streak;

    if (justStarted) {
      scale.value = withSequence(withSpring(1.6, { damping: 4, stiffness: 300 }), withSpring(1, { damping: 5 }));
    }
  }, [streak, scale]);

  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View style={style}>
      <Icon icon={Flame} size={size} color={colors.streak} />
    </Animated.View>
  );
}
