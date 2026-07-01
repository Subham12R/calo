import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

import { NutritionBreakdown } from "@/components/note/NutritionBreakdown";
import { colors } from "@/constants/colors";
import { useDeleteNote, useUpdateNote } from "@/features/notes/hooks";
import type { NutritionSummary } from "@/types/nutrition";

interface AIResponseProps {
  noteId: string;
  noteText: string;
  nutrition: NutritionSummary;
  animate?: boolean;
}

const TYPE_INTERVAL_MS = 18;

export function AIResponse({ noteId, noteText, nutrition, animate = false }: AIResponseProps) {
  const [expanded, setExpanded] = useState(false);
  const deleteNote = useDeleteNote();
  const updateNote = useUpdateNote();
  const summary = `${nutrition.meal} · ${Math.round(nutrition.calories)} cal`;
  const [typedLength, setTypedLength] = useState(animate ? 0 : summary.length);

  const typed = typedLength >= summary.length;

  useEffect(() => {
    if (!animate) return;

    let index = 0;
    const interval = setInterval(() => {
      index += 1;
      setTypedLength(index);
      if (index >= summary.length) clearInterval(interval);
    }, TYPE_INTERVAL_MS);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View style={{ width: "100%", alignItems: "flex-start", gap: 8 }}>
      {!expanded ? (
        <Animated.View
          entering={FadeIn.duration(180)}
          exiting={FadeOut.duration(120)}
          style={{ width: "100%", alignItems: "flex-start", gap: 8 }}
        >
          <Pressable
            onPress={() => setExpanded(true)}
            disabled={!typed}
            className="active:opacity-70"
            style={{ width: "100%", alignItems: "flex-start", gap: 8 }}
          >
            <Text className="text-[17px] leading-[25px] font-semibold" style={{ color: colors.ink }}>
              {summary.slice(0, typedLength)}
              {typed ? <Text style={{ color: colors.accent }}> ✦</Text> : <Caret />}
            </Text>

            {typed ? (
              <Animated.View
                entering={animate ? FadeIn.duration(200) : undefined}
                style={{ flexDirection: "row", alignItems: "center", gap: 12 }}
              >
                <Text className="text-[12px] font-semibold" style={{ color: colors.macro.protein }}>
                  Protein {Math.round(nutrition.protein)}g
                </Text>
                <Dot />
                <Text className="text-[12px] font-semibold" style={{ color: colors.macro.carbs }}>
                  Carbs {Math.round(nutrition.carbs)}g
                </Text>
                <Dot />
                <Text className="text-[12px] font-semibold" style={{ color: colors.macro.fat }}>
                  Fat {Math.round(nutrition.fat)}g
                </Text>
              </Animated.View>
            ) : null}
          </Pressable>
        </Animated.View>
      ) : null}

      {expanded && typed ? (
        <Animated.View entering={FadeIn.duration(200)} exiting={FadeOut.duration(150)} style={{ width: "100%" }}>
          <NutritionBreakdown
            noteText={noteText}
            nutrition={nutrition}
            onCollapse={() => setExpanded(false)}
            onDelete={() => deleteNote(noteId)}
            onSave={(updates) => updateNote(noteId, updates)}
          />
        </Animated.View>
      ) : null}
    </View>
  );
}

function Caret() {
  return <Text style={{ color: colors.accent }}>▍</Text>;
}

function Dot() {
  return <View className="h-[3px] w-[3px] rounded-full" style={{ backgroundColor: colors.dot }} />;
}
