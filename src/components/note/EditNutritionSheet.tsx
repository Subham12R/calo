import { useState } from "react";
import { ActivityIndicator, Modal, Pressable, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors } from "@/constants/colors";
import { radius } from "@/constants/radius";
import { parseNote } from "@/features/nutrition/parser";
import { profileStore } from "@/features/profile/store";
import type { Meal, NutritionSummary } from "@/types/nutrition";

export interface NoteEdits {
  text: string;
  nutrition: NutritionSummary;
}

interface EditNutritionSheetProps {
  visible: boolean;
  text: string;
  nutrition: NutritionSummary;
  onClose: () => void;
  onSave: (updates: NoteEdits) => void;
}

const MEALS: Meal[] = ["Breakfast", "Lunch", "Dinner", "Snack"];

export function EditNutritionSheet({ visible, text, nutrition, onClose, onSave }: EditNutritionSheetProps) {
  const insets = useSafeAreaInsets();
  const [noteText, setNoteText] = useState(text);
  const [meal, setMeal] = useState<Meal>(nutrition.meal);
  const [calories, setCalories] = useState(String(Math.round(nutrition.calories)));
  const [protein, setProtein] = useState(String(Math.round(nutrition.protein)));
  const [carbs, setCarbs] = useState(String(Math.round(nutrition.carbs)));
  const [fat, setFat] = useState(String(Math.round(nutrition.fat)));
  const [refetching, setRefetching] = useState(false);

  const textChanged = noteText.trim() !== text.trim();

  const handleSave = async () => {
    const trimmedText = noteText.trim();

    if (textChanged && trimmedText) {
      setRefetching(true);
      const refreshed = await parseNote(trimmedText, profileStore.getSnapshot().aiSettings.useWebSearch);
      setRefetching(false);
      onSave({ text: trimmedText, nutrition: refreshed });
      onClose();
      return;
    }

    onSave({
      text: trimmedText,
      nutrition: {
        ...nutrition,
        meal,
        calories: Math.max(0, Math.round(Number(calories) || 0)),
        protein: Math.max(0, Math.round(Number(protein) || 0)),
        carbs: Math.max(0, Math.round(Number(carbs) || 0)),
        fat: Math.max(0, Math.round(Number(fat) || 0)),
      },
    });
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable
        className="flex-1 justify-end"
        style={{ backgroundColor: "rgba(17, 17, 17, 0.4)" }}
        onPress={onClose}
      >
        <Pressable
          onPress={(event) => event.stopPropagation()}
          className="w-full gap-4 p-5"
          style={{
            backgroundColor: colors.surface,
            borderTopLeftRadius: radius.xl,
            borderTopRightRadius: radius.xl,
            paddingBottom: insets.bottom + 20,
          }}
        >
          <Text className="text-[17px] font-semibold" style={{ color: colors.ink }}>
            Edit meal
          </Text>

          <View className="gap-1.5">
            <Text className="text-[12px] font-medium" style={{ color: colors.inkMuted }}>
              What you ate
            </Text>
            <TextInput
              value={noteText}
              onChangeText={setNoteText}
              multiline
              className="rounded-xl px-3 py-2 text-[15px]"
              style={{ backgroundColor: colors.card, color: colors.ink, minHeight: 60 }}
            />
          </View>

          <View className="flex-row flex-wrap gap-2">
            {MEALS.map((option) => (
              <Pressable
                key={option}
                onPress={() => setMeal(option)}
                className="rounded-full px-4 py-2"
                style={{ backgroundColor: option === meal ? colors.accent : colors.card }}
              >
                <Text
                  className="text-[13px] font-semibold"
                  style={{ color: option === meal ? colors.surface : colors.inkMuted }}
                >
                  {option}
                </Text>
              </Pressable>
            ))}
          </View>

          {textChanged ? (
            <Text className="text-[12px] font-medium" style={{ color: colors.inkMuted }}>
              Calories and macros will be recalculated from your updated description.
            </Text>
          ) : (
            <>
              <Field label="Calories" value={calories} onChangeText={setCalories} />

              <View className="flex-row gap-3">
                <Field label="Protein (g)" value={protein} onChangeText={setProtein} style={{ flex: 1 }} />
                <Field label="Carbs (g)" value={carbs} onChangeText={setCarbs} style={{ flex: 1 }} />
                <Field label="Fat (g)" value={fat} onChangeText={setFat} style={{ flex: 1 }} />
              </View>
            </>
          )}

          <View className="flex-row gap-3 pt-2">
            <Pressable
              onPress={onClose}
              disabled={refetching}
              className="flex-1 items-center rounded-full py-3 active:opacity-70"
              style={{ backgroundColor: colors.card, opacity: refetching ? 0.5 : 1 }}
            >
              <Text className="text-[15px] font-semibold" style={{ color: colors.inkMuted }}>
                Cancel
              </Text>
            </Pressable>
            <Pressable
              onPress={handleSave}
              disabled={refetching}
              className="flex-1 items-center rounded-full py-3 active:opacity-70"
              style={{ backgroundColor: colors.accent, opacity: refetching ? 0.7 : 1 }}
            >
              {refetching ? (
                <ActivityIndicator color={colors.surface} />
              ) : (
                <Text className="text-[15px] font-semibold" style={{ color: colors.surface }}>
                  Save
                </Text>
              )}
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function Field({
  label,
  value,
  onChangeText,
  style,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  style?: { flex: number };
}) {
  return (
    <View style={style} className="gap-1.5">
      <Text className="text-[12px] font-medium" style={{ color: colors.inkMuted }}>
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType="numeric"
        className="rounded-xl px-3 py-2 text-[15px]"
        style={{ backgroundColor: colors.card, color: colors.ink }}
      />
    </View>
  );
}
