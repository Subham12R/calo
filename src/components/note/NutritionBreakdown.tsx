import { useState } from "react";
import { Alert, Platform, Pressable, Text, TextInput, View } from "react-native";
import { Image } from "expo-image";
import * as WebBrowser from "expo-web-browser";
import { ChevronUp, Trash2 } from "lucide-react-native";

import { EditNutritionSheet, type NoteEdits } from "@/components/note/EditNutritionSheet";
import { Icon } from "@/components/common/Icon";
import { colors } from "@/constants/colors";
import { radius } from "@/constants/radius";
import { getFoodEmoji } from "@/features/nutrition/emoji";
import { useProfile } from "@/features/profile/hooks";
import type { FoodItem, NutritionSummary } from "@/types/nutrition";

const DEFAULT_QUANTITY = { amount: 1, unit: "serving" };

interface NutritionBreakdownProps {
  noteText: string;
  nutrition: NutritionSummary;
  onCollapse?: () => void;
  onDelete?: () => void;
  onSave?: (updates: NoteEdits) => void;
}

const MACRO_SCALE = { protein: 75, carbs: 100, fat: 65 };

export function NutritionBreakdown({ noteText, nutrition, onCollapse, onDelete, onSave }: NutritionBreakdownProps) {
  const [editing, setEditing] = useState(false);
  const profile = useProfile();
  const estimateMargin = Math.max(2, Math.round((100 - nutrition.confidence) / 2));
  const sources = profile.aiSettings.showSources ? (nutrition.sources ?? []) : [];

  const handleDelete = () => {
    if (Platform.OS === "web") {
      if (window.confirm("Delete this entry? This will remove the note and its nutrition estimate.")) {
        onDelete?.();
      }
      return;
    }

    Alert.alert("Delete entry", "This will remove this note and its nutrition estimate.", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: onDelete },
    ]);
  };

  const handleQuantityChange = (index: number, newAmount: number) => {
    const target = nutrition.foods[index];
    const oldAmount = target.quantity?.amount ?? DEFAULT_QUANTITY.amount;
    const ratio = oldAmount > 0 ? newAmount / oldAmount : 1;

    const foods = nutrition.foods.map((food, i) =>
      i === index
        ? {
            ...food,
            quantity: { amount: newAmount, unit: food.quantity?.unit ?? DEFAULT_QUANTITY.unit },
            calories: Math.round(food.calories * ratio),
            protein: Math.round(food.protein * ratio),
            carbs: Math.round(food.carbs * ratio),
            fat: Math.round(food.fat * ratio),
          }
        : food,
    );

    const totals = foods.reduce(
      (acc, food) => ({
        calories: acc.calories + food.calories,
        protein: acc.protein + food.protein,
        carbs: acc.carbs + food.carbs,
        fat: acc.fat + food.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 },
    );

    onSave?.({ text: noteText, nutrition: { ...nutrition, foods, ...totals } });
  };

  return (
    <View
      className="w-full gap-4 p-4"
      style={{
        backgroundColor: colors.card,
        borderRadius: radius.xl,
        borderWidth: 1,
        borderColor: colors.divider,
        boxShadow: "0px 8px 20px rgba(17, 17, 17, 0.08)",
      }}
    >
      <View className="flex-row items-center justify-between">
        <Text className="text-[17px] font-semibold" style={{ color: colors.ink }}>
          {nutrition.meal} · {Math.round(nutrition.calories)} Calories
        </Text>
        <Pressable onPress={onCollapse} hitSlop={10}>
          <Icon icon={ChevronUp} size={18} color={colors.inkMuted} strokeWidth={2} />
        </Pressable>
      </View>

      {sources.length > 0 ? (
        <View className="flex-row items-center gap-2">
          <View className="flex-row">
            {sources.slice(0, 4).map((source, index) => (
              <Pressable key={source.link} onPress={() => WebBrowser.openBrowserAsync(source.link)}>
                <View
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: radius.full,
                    backgroundColor: "#D9DCE1",
                    borderWidth: 2,
                    borderColor: colors.card,
                    marginLeft: index === 0 ? 0 : -8,
                    overflow: "hidden",
                  }}
                >
                  <Image
                    source={{ uri: `https://www.google.com/s2/favicons?sz=64&domain=${source.domain}` }}
                    style={{ width: "100%", height: "100%" }}
                  />
                </View>
              </Pressable>
            ))}
          </View>
          <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
            {sources.length} Source{sources.length === 1 ? "" : "s"}
          </Text>
        </View>
      ) : null}

      <View className="gap-2">
        {nutrition.foods.map((food, index) => (
          <View key={`${food.name}-${index}`} className="flex-row items-center gap-2">
            <Text className="text-[16px]">{getFoodEmoji(food.name)}</Text>
            <Text className="flex-1 text-[14px]" style={{ color: colors.ink }}>
              {food.name}
            </Text>
            <EditableQuantity food={food} onChangeAmount={(amount) => handleQuantityChange(index, amount)} />
          </View>
        ))}
      </View>

      <View className="gap-3">
        <MacroBar label="Protein" value={nutrition.protein} max={MACRO_SCALE.protein} color={colors.macro.protein} />
        <MacroBar label="Carbs" value={nutrition.carbs} max={MACRO_SCALE.carbs} color={colors.macro.carbs} />
        <MacroBar label="Fat" value={nutrition.fat} max={MACRO_SCALE.fat} color={colors.macro.fat} />
      </View>

      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-3">
          <Text className="text-[12px] font-medium" style={{ color: colors.inkMuted }}>
            Confidence {Math.round(nutrition.confidence)}%
          </Text>
          <Text className="text-[12px] font-medium" style={{ color: colors.inkMuted }}>
            EST. ±{estimateMargin}%
          </Text>
        </View>
        <View className="flex-row items-center gap-4">
          <Pressable className="active:opacity-60" onPress={handleDelete}>
            <Icon icon={Trash2} size={16} color={colors.danger} strokeWidth={2} />
          </Pressable>
          <Pressable className="active:opacity-60" onPress={() => setEditing(true)}>
            <Text className="text-[13px] font-semibold" style={{ color: colors.accent }}>
              Edit
            </Text>
          </Pressable>
        </View>
      </View>

      {onSave ? (
        <EditNutritionSheet
          visible={editing}
          text={noteText}
          nutrition={nutrition}
          onClose={() => setEditing(false)}
          onSave={onSave}
        />
      ) : null}
    </View>
  );
}

function EditableQuantity({ food, onChangeAmount }: { food: FoodItem; onChangeAmount: (amount: number) => void }) {
  const quantity = food.quantity ?? DEFAULT_QUANTITY;
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(String(quantity.amount));

  const commit = () => {
    const parsed = Number(draft);
    if (Number.isFinite(parsed) && parsed > 0) {
      onChangeAmount(parsed);
    } else {
      setDraft(String(quantity.amount));
    }
    setEditing(false);
  };

  if (editing) {
    return (
      <View className="flex-row items-center gap-1">
        <TextInput
          autoFocus
          value={draft}
          onChangeText={setDraft}
          onBlur={commit}
          onSubmitEditing={commit}
          returnKeyType="done"
          keyboardType="numeric"
          selectTextOnFocus
          className="text-right text-[13px] font-medium"
          style={{ color: colors.ink, outlineWidth: 0, minWidth: 28 }}
        />
        <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
          {quantity.unit}
        </Text>
      </View>
    );
  }

  return (
    <Pressable
      onPress={() => {
        setDraft(String(quantity.amount));
        setEditing(true);
      }}
      hitSlop={8}
      className="active:opacity-60"
    >
      <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
        {quantity.amount} {quantity.unit}
      </Text>
    </Pressable>
  );
}

function MacroBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const percent = Math.min(100, (value / max) * 100);

  return (
    <View className="gap-1.5">
      <Text className="text-[13px] font-semibold" style={{ color: colors.ink }}>
        {label} {Math.round(value)}g
      </Text>
      <View style={{ height: 6, borderRadius: radius.full, backgroundColor: colors.progressTrack, overflow: "hidden" }}>
        <View style={{ width: `${percent}%`, height: "100%", borderRadius: radius.full, backgroundColor: color }} />
      </View>
    </View>
  );
}
