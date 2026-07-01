import { Pressable, Text, View } from "react-native";
import Animated, { Easing, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Glass } from "@/components/common/Glass";
import { colors } from "@/constants/colors";
import { estimateMicronutrients } from "@/features/nutrition/micros";

interface Totals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface RemainingCaloriesSheetProps {
  visible: boolean;
  onClose: () => void;
  remaining: number;
  dailyGoal: number;
  totals: Totals;
  proteinTarget: number;
  carbsTarget: number;
  fatTarget: number;
}

const DOCK_ROW_HEIGHT = 56;
const DOCK_GAP = 14;

function expandFromBottom() {
  "worklet";
  return {
    initialValues: { transform: [{ scaleY: 0.2 }], opacity: 0 },
    animations: {
      transform: [{ scaleY: withTiming(1, { duration: 320, easing: Easing.out(Easing.back(1.3)) }) }],
      opacity: withTiming(1, { duration: 180 }),
    },
  };
}

function collapseToBottom() {
  "worklet";
  return {
    initialValues: { transform: [{ scaleY: 1 }], opacity: 1 },
    animations: {
      transform: [{ scaleY: withTiming(0.2, { duration: 160, easing: Easing.in(Easing.ease) }) }],
      opacity: withTiming(0, { duration: 140 }),
    },
  };
}

export function RemainingCaloriesSheet({
  visible,
  onClose,
  remaining,
  dailyGoal,
  totals,
  proteinTarget,
  carbsTarget,
  fatTarget,
}: RemainingCaloriesSheetProps) {
  const insets = useSafeAreaInsets();

  if (!visible) return null;

  const micros = estimateMicronutrients(totals);
  const bottomOffset = insets.bottom + 12 + DOCK_ROW_HEIGHT + DOCK_GAP;

  return (
    <>
      <Pressable onPress={onClose} style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }} />

      <Animated.View
        entering={expandFromBottom}
        exiting={collapseToBottom}
        style={{ position: "absolute", left: 20, right: 20, bottom: bottomOffset, transformOrigin: "bottom" }}
      >
        <Glass
          tintColor="rgba(255, 255, 255, 0.78)"
          style={{
            borderRadius: 28,
            padding: 20,
            backgroundColor: "rgba(255, 255, 255, 0.78)",
            borderColor: "rgba(255, 255, 255, 0.6)",
            shadowColor: "#000",
            shadowOpacity: 0.15,
            shadowRadius: 28,
            shadowOffset: { width: 0, height: 14 },
          }}
        >
          <View className="w-full flex-row items-end gap-2">
            <Text style={{ fontSize: 44, fontWeight: "700", color: colors.ink, lineHeight: 48 }}>
              {Math.round(remaining)}
            </Text>
            <Text style={{ fontSize: 17, fontWeight: "600", color: colors.inkMuted, paddingBottom: 5 }}>
              / {dailyGoal} kcal
            </Text>
          </View>
          <Text className="pt-1 text-[13px] font-medium" style={{ color: colors.inkMuted }}>
            Remaining today
          </Text>

          <View className="w-full gap-3 pt-5">
            <MacroBar label="Protein" value={totals.protein} target={proteinTarget} color={colors.macro.protein} />
            <MacroBar label="Carbs" value={totals.carbs} target={carbsTarget} color={colors.macro.carbs} />
            <MacroBar label="Fat" value={totals.fat} target={fatTarget} color={colors.macro.fat} />
          </View>

          <View className="w-full gap-3 pt-5">
            <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
              Detailed (estimated)
            </Text>
            <View className="w-full flex-row flex-wrap gap-2">
              <MicroChip label="Fiber" value={`${micros.fiber}g`} />
              <MicroChip label="Sugar" value={`${micros.sugar}g`} />
              <MicroChip label="Sodium" value={`${micros.sodium}mg`} />
              <MicroChip label="Vitamin C" value={`${micros.vitaminC}mg`} />
              <MicroChip label="Iron" value={`${micros.iron}mg`} />
              <MicroChip label="Calcium" value={`${micros.calcium}mg`} />
            </View>
          </View>
        </Glass>
      </Animated.View>
    </>
  );
}

function MacroBar({ label, value, target, color }: { label: string; value: number; target: number; color: string }) {
  const progress = Math.min(1, target > 0 ? value / target : 0);

  return (
    <View className="w-full gap-2">
      <View className="w-full flex-row items-center justify-between">
        <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
          {label}
        </Text>
        <Text className="text-[13px] font-medium" style={{ color: colors.ink }}>
          {Math.round(value)}g / {target}g
        </Text>
      </View>
      <View className="h-2 w-full overflow-hidden rounded" style={{ backgroundColor: colors.background }}>
        <View className="h-full rounded" style={{ width: `${progress * 100}%`, backgroundColor: color }} />
      </View>
    </View>
  );
}

function MicroChip({ label, value }: { label: string; value: string }) {
  return (
    <View
      className="gap-1 rounded-2xl px-3 py-2"
      style={{ backgroundColor: "rgba(255, 255, 255, 0.6)", borderWidth: 1, borderColor: colors.divider, minWidth: 92 }}
    >
      <Text className="text-[11px] font-medium" style={{ color: colors.inkMuted }}>
        {label}
      </Text>
      <Text className="text-[15px] font-semibold" style={{ color: colors.ink }}>
        {value}
      </Text>
    </View>
  );
}
