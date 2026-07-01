import { useMemo, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { Redirect } from "expo-router";

import { Screen } from "@/components/common/Screen";
import { ScreenHeader } from "@/components/common/ScreenHeader";
import { Title } from "@/components/common/Typography";
import { BottomDock } from "@/components/navigation/BottomDock";
import { StreakFlame } from "@/components/navigation/StreakFlame";
import { NoteCard } from "@/components/note/NoteCard";
import { NoteInput } from "@/components/note/NoteInput";
import { RemainingCaloriesSheet } from "@/components/note/RemainingCaloriesSheet";
import { colors } from "@/constants/colors";
import { useAddNote, useNotes } from "@/features/notes/hooks";
import { computeStreak } from "@/features/notes/streak";
import { useProfile } from "@/features/profile/hooks";

export default function Home() {
  const notes = useNotes();
  const addNote = useAddNote();
  const profile = useProfile();
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [answeredIds, setAnsweredIds] = useState<Set<string>>(new Set());
  const [showCalorieSheet, setShowCalorieSheet] = useState(false);

  const totals = useMemo(
    () =>
      notes.reduce(
        (acc, note) => ({
          calories: acc.calories + note.nutrition.calories,
          protein: acc.protein + note.nutrition.protein,
          carbs: acc.carbs + note.nutrition.carbs,
          fat: acc.fat + note.nutrition.fat,
        }),
        { calories: 0, protein: 0, carbs: 0, fat: 0 },
      ),
    [notes],
  );

  const remainingCalories = profile.goals.dailyCalories - totals.calories;

  const streak = useMemo(() => computeStreak(notes), [notes]);

  const handleSubmit = (text: string) => {
    const { id, done } = addNote(text);
    setPendingId(id);

    done.finally(() => {
      setPendingId(null);
      setAnsweredIds((prev) => new Set(prev).add(id));
    });
  };

  if (!profile.hasOnboarded) {
    return <Redirect href="/onboarding" />;
  }

  return (
    <Screen>
      <ScreenHeader
        right={
          <View className="flex-row items-center gap-1">
            <StreakFlame streak={streak} size={18} />
            <Text className="text-[15px] font-semibold" style={{ color: colors.streak }}>
              {streak}
            </Text>
          </View>
        }
      >
        <Title>Calo</Title>
      </ScreenHeader>

      <ScrollView
        className="flex-1 px-6"
        contentContainerStyle={{ gap: 40, paddingTop: 12, paddingBottom: 180 }}
        keyboardShouldPersistTaps="handled"
      >
        <NoteInput onSubmit={handleSubmit} />

        <View className="w-full">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              isPending={note.id === pendingId}
              animateResponse={answeredIds.has(note.id)}
            />
          ))}
        </View>
      </ScrollView>

      <BottomDock remainingCalories={remainingCalories} onCenterPress={() => setShowCalorieSheet(true)} />

      <RemainingCaloriesSheet
        visible={showCalorieSheet}
        onClose={() => setShowCalorieSheet(false)}
        remaining={remainingCalories}
        dailyGoal={profile.goals.dailyCalories}
        totals={totals}
        proteinTarget={profile.goals.protein}
        carbsTarget={profile.goals.carbs}
        fatTarget={profile.goals.fat}
      />
    </Screen>
  );
}
