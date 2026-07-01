import { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Bone, Candy, ChevronLeft, ChevronRight, Citrus, Droplet, Magnet, Wheat } from "lucide-react-native";
import type { LucideIcon } from "lucide-react-native";

import { Glass } from "@/components/common/Glass";
import { Icon } from "@/components/common/Icon";
import { Screen } from "@/components/common/Screen";
import { ScreenHeader } from "@/components/common/ScreenHeader";
import { Title } from "@/components/common/Typography";
import { BottomDock } from "@/components/navigation/BottomDock";
import { NoteCard } from "@/components/note/NoteCard";
import { colors } from "@/constants/colors";
import { useNotes } from "@/features/notes/hooks";
import { estimateMicronutrients } from "@/features/nutrition/micros";
import { useProfile } from "@/features/profile/hooks";
import { isSameDay } from "@/lib/dayjs";

const WEEKDAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

type DayStatus = "good" | "over" | "high" | "none";

function statusColor(status: DayStatus) {
  switch (status) {
    case "good":
      return colors.macro.protein;
    case "over":
      return colors.macro.carbs;
    case "high":
      return colors.macro.fat;
    default:
      return colors.divider;
  }
}

function getMonthDays(year: number, month: number) {
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = new Array(firstWeekday).fill(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(day);
  return cells;
}

export default function CalendarScreen() {
  const notes = useNotes();
  const profile = useProfile();
  const goals = profile.goals;
  const today = useMemo(() => new Date(), []);
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState(today);

  const remainingCalories = goals.dailyCalories - notes.reduce((total, note) => total + note.nutrition.calories, 0);

  const monthLabel = viewDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const days = getMonthDays(viewDate.getFullYear(), viewDate.getMonth());

  const notesByDay = useMemo(() => {
    const map = new Map<string, typeof notes>();
    for (const note of notes) {
      const date = new Date(note.createdAt);
      const key = date.toDateString();
      map.set(key, [...(map.get(key) ?? []), note]);
    }
    return map;
  }, [notes]);

  const dayStatus = (day: number): DayStatus => {
    const date = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    if (date > today) return "none";

    const dayNotes = notesByDay.get(date.toDateString());
    if (!dayNotes || dayNotes.length === 0) return "none";

    const calories = dayNotes.reduce((total, note) => total + note.nutrition.calories, 0);
    if (calories <= goals.dailyCalories * 0.9) return "good";
    if (calories <= goals.dailyCalories * 1.1) return "over";
    return "high";
  };

  const selectedNotes = notesByDay.get(selectedDate.toDateString()) ?? [];
  const selectedTotals = selectedNotes.reduce(
    (totals, note) => ({
      calories: totals.calories + note.nutrition.calories,
      protein: totals.protein + note.nutrition.protein,
      carbs: totals.carbs + note.nutrition.carbs,
      fat: totals.fat + note.nutrition.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );
  const selectedMicros = estimateMicronutrients(selectedTotals);

  return (
    <Screen>
      <ScreenHeader>
        <Title>Calendar</Title>
      </ScreenHeader>

      <ScrollView
        className="flex-1 px-6"
        contentContainerStyle={{ gap: 32, paddingTop: 12, paddingBottom: 16 }}
      >
        <View className="w-full gap-5">
          <View className="w-full flex-row items-center justify-between">
            <Pressable
              hitSlop={12}
              className="active:opacity-60"
              onPress={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))}
            >
              <Icon icon={ChevronLeft} size={20} />
            </Pressable>
            <Text className="text-[22px] font-semibold" style={{ color: colors.ink }}>
              {monthLabel}
            </Text>
            <Pressable
              hitSlop={12}
              className="active:opacity-60"
              onPress={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))}
            >
              <Icon icon={ChevronRight} size={20} />
            </Pressable>
          </View>

          <View className="w-full flex-row">
            {WEEKDAY_LABELS.map((label, index) => (
              <View key={`${label}-${index}`} style={{ width: `${100 / 7}%` }} className="items-center">
                <Text className="text-[12px] font-medium" style={{ color: colors.inkMuted }}>
                  {label}
                </Text>
              </View>
            ))}
          </View>

          <View className="w-full flex-row flex-wrap">
            {days.map((day, index) => {
              if (day === null) return <View key={`empty-${index}`} style={{ width: `${100 / 7}%` }} />;

              const date = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
              const selected = isSameDay(date, selectedDate);
              const status = dayStatus(day);

              return (
                <Pressable
                  key={day}
                  onPress={() => setSelectedDate(date)}
                  style={{ width: `${100 / 7}%` }}
                  className="items-center justify-center gap-1 py-2 active:opacity-60"
                >
                  {selected ? (
                    <Glass
                      tintColor="rgba(34, 197, 94, 0.35)"
                      style={{
                        height: 32,
                        width: 32,
                        borderRadius: 12,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "rgba(34, 197, 94, 0.06)",
                        borderColor: "rgba(34, 197, 94, 0.3)",
                      }}
                    >
                      <Text className="text-[16px]" style={{ color: colors.ink }}>
                        {day}
                      </Text>
                    </Glass>
                  ) : (
                    <View className="items-center justify-center rounded-xl" style={{ height: 44, width: 44 }}>
                      <Text className="text-[16px]" style={{ color: colors.ink }}>
                        {day}
                      </Text>
                      <View
                        className="h-[6px] w-[6px] rounded-full"
                        style={{
                          backgroundColor: statusColor(status),
                          borderWidth: status === "none" ? 1 : 0,
                          borderColor: colors.divider,
                        }}
                      />
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>

        <View className="h-px w-full" style={{ backgroundColor: colors.divider }} />

        <View className="w-full gap-4">
          <Text className="text-[17px] font-medium" style={{ color: colors.ink }}>
            {selectedDate.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </Text>

          <View
            className="w-full gap-5 rounded-[20px] p-5"
            style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.divider }}
          >
            <View className="w-full flex-row items-baseline justify-between">
              <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
                Calories consumed
              </Text>
              <Text className="text-[20px] font-semibold" style={{ color: colors.accentStrong }}>
                {Math.round(selectedTotals.calories).toLocaleString()} kcal
              </Text>
            </View>

            <View className="w-full gap-3">
              <MacroBar label="Protein" value={selectedTotals.protein} target={goals.protein} color={colors.macro.protein} />
              <MacroBar label="Carbs" value={selectedTotals.carbs} target={goals.carbs} color={colors.macro.carbs} />
              <MacroBar label="Fat" value={selectedTotals.fat} target={goals.fat} color={colors.macro.fat} />
            </View>

            <View className="w-full flex-row flex-wrap" style={{ gap: 8 }}>
              <MicroCard icon={Wheat} label="Fiber" value={`${selectedMicros.fiber}g`} />
              <MicroCard icon={Candy} label="Sugar" value={`${selectedMicros.sugar}g`} />
              <MicroCard icon={Droplet} label="Sodium" value={`${selectedMicros.sodium}mg`} />
              <MicroCard icon={Citrus} label="Vitamin C" value={`${selectedMicros.vitaminC}mg`} />
              <MicroCard icon={Magnet} label="Iron" value={`${selectedMicros.iron}mg`} />
              <MicroCard icon={Bone} label="Calcium" value={`${selectedMicros.calcium}mg`} />
            </View>
          </View>
        </View>

        <View className="w-full gap-4">
          <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
            Logged
          </Text>

          {selectedNotes.length > 0 ? (
            selectedNotes.map((note) => <NoteCard key={note.id} note={note} />)
          ) : (
            <Text className="text-[15px]" style={{ color: colors.inkMuted }}>
              Nothing logged on this day yet.
            </Text>
          )}
        </View>
      </ScrollView>

      <BottomDock remainingCalories={remainingCalories} />
    </Screen>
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

function MicroCard({ icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <View
      className="items-start gap-1.5 rounded-2xl p-3"
      style={{ width: "31%", backgroundColor: colors.card }}
    >
      <Icon icon={icon} size={16} color={colors.inkMuted} />
      <Text className="text-[14px] font-semibold" style={{ color: colors.ink }}>
        {value}
      </Text>
      <Text className="text-[11px] font-medium" style={{ color: colors.inkMuted }}>
        {label}
      </Text>
    </View>
  );
}
