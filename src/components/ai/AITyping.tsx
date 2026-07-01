import { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  Easing,
  interpolateColor,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const LABEL = "Thinking…";
const BASE_COLOR = "#B9BEC7";
const HIGHLIGHT_COLOR = "#3A3F47";
const WAVE_WIDTH = 4;
const CHAR_STYLE = { fontSize: 17, fontWeight: "600" as const, letterSpacing: 0.2 };

function ShimmerChar({ char, index, progress }: { char: string; index: number; progress: SharedValue<number> }) {
  const style = useAnimatedStyle(() => {
    const distance = Math.abs(progress.value - index);
    const t = Math.max(0, 1 - distance / WAVE_WIDTH);
    return { color: interpolateColor(t, [0, 1], [BASE_COLOR, HIGHLIGHT_COLOR]) };
  });

  return (
    <Animated.Text style={[CHAR_STYLE, style]}>{char === " " ? " " : char}</Animated.Text>
  );
}

export function AITyping() {
  const progress = useSharedValue(-WAVE_WIDTH);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(LABEL.length + WAVE_WIDTH, { duration: 1400, easing: Easing.linear }),
      -1,
      false,
    );
  }, [progress]);

  return (
    <View style={{ flexDirection: "row", alignSelf: "flex-start" }}>
      {LABEL.split("").map((char, index) => (
        <ShimmerChar key={index} char={char} index={index} progress={progress} />
      ))}
    </View>
  );
}
