import { useEffect, useState } from "react";
import { TextInput, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

import { colors } from "@/constants/colors";

interface NoteInputProps {
  onSubmit: (text: string) => void;
}

export function NoteInput({ onSubmit }: NoteInputProps) {
  const [text, setText] = useState("");
  const [focused, setFocused] = useState(false);
  const caretOpacity = useSharedValue(1);

  useEffect(() => {
    caretOpacity.value = withRepeat(
      withSequence(withTiming(0, { duration: 500 }), withTiming(1, { duration: 500 })),
      -1,
      true,
    );
  }, [caretOpacity]);

  const caretStyle = useAnimatedStyle(() => ({ opacity: caretOpacity.value }));

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
    setText("");
  };

  const showIdleCaret = !focused && text.length === 0;

  return (
    <View className="w-full flex-row items-center justify-end gap-2">
      <TextInput
        value={text}
        onChangeText={setText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onSubmitEditing={handleSubmit}
        returnKeyType="done"
        placeholder="Write anything..."
        placeholderTextColor={colors.placeholder}
        className="flex-1 text-right text-[17px]"
        style={{ color: colors.ink, outlineWidth: 0, outlineColor: "transparent" }}
      />
      {showIdleCaret ? (
        <Animated.View
          style={[{ height: 20, width: 2, borderRadius: 1, backgroundColor: colors.ink }, caretStyle]}
        />
      ) : null}
    </View>
  );
}
