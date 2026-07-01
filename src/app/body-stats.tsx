import { ScrollView, Text, View } from "react-native";
import { Activity, Cake, Flame, Ruler, Zap } from "lucide-react-native";
import type { LucideIcon } from "lucide-react-native";

import { Icon } from "@/components/common/Icon";
import { Screen } from "@/components/common/Screen";
import { ScreenHeader } from "@/components/common/ScreenHeader";
import { Title } from "@/components/common/Typography";
import { BottomDock } from "@/components/navigation/BottomDock";
import { colors } from "@/constants/colors";
import { useNotes } from "@/features/notes/hooks";
import {
  ACTIVITY_LABELS,
  bmiCategory,
  computeBMI,
  computeBMR,
  computeRecommendedCalories,
  SEX_LABELS,
} from "@/features/profile/calculator";
import { useProfile } from "@/features/profile/hooks";

interface StatCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
  description: string;
  color?: string;
}

function StatCard({ icon, title, value, description, color }: StatCardProps) {
  return (
    <View
      className="w-full gap-2 rounded-[20px] p-4"
      style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.divider }}
    >
      <View className="flex-row items-center gap-3">
        <Icon icon={icon} size={20} color={color ?? colors.icon} />
        <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
          {title}
        </Text>
      </View>
      <Text className="text-[24px] font-semibold" style={{ color: colors.ink }}>
        {value}
      </Text>
      <Text className="text-[12px]" style={{ color: colors.inkMuted }}>
        {description}
      </Text>
    </View>
  );
}

function InfoRow({ icon, label, value, isLast }: { icon: LucideIcon; label: string; value: string; isLast?: boolean }) {
  return (
    <View
      className="w-full flex-row items-center justify-between px-4 py-3"
      style={isLast ? undefined : { borderBottomWidth: 1, borderBottomColor: colors.divider }}
    >
      <View className="flex-row items-center gap-3">
        <Icon icon={icon} size={20} />
        <Text className="text-[17px]" style={{ color: colors.ink }}>
          {label}
        </Text>
      </View>
      <Text className="text-[17px]" style={{ color: colors.inkMuted }}>
        {value}
      </Text>
    </View>
  );
}

export default function BodyStatsScreen() {
  const notes = useNotes();
  const profile = useProfile();

  const remainingCalories =
    profile.goals.dailyCalories - notes.reduce((total, note) => total + note.nutrition.calories, 0);

  const bmi = computeBMI(profile.weightKg, profile.heightCm);
  const bmr = computeBMR(profile);
  const tdee = computeRecommendedCalories(profile);

  return (
    <Screen>
      <ScreenHeader showBack>
        <Title>Body Stats</Title>
      </ScreenHeader>

      <ScrollView className="flex-1 px-6" contentContainerStyle={{ gap: 20, paddingTop: 12, paddingBottom: 180 }}>
        <StatCard
          icon={Activity}
          title="BMI"
          value={bmi.toFixed(1)}
          description={`${bmiCategory(bmi)} range, based on your height & weight`}
        />
        <StatCard
          icon={Flame}
          title="BMR"
          value={`${Math.round(bmr).toLocaleString()} kcal`}
          description="Calories your body burns at rest"
        />
        <StatCard
          icon={Zap}
          title="TDEE"
          value={`${tdee.toLocaleString()} kcal`}
          description="Total daily energy expenditure at your activity level"
          color={colors.accent}
        />

        <View className="w-full gap-2">
          <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
            Current Stats
          </Text>
          <View
            className="w-full overflow-hidden rounded-[20px]"
            style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.divider }}
          >
            <InfoRow icon={Activity} label="Weight" value={`${profile.weightKg} kg`} />
            <InfoRow icon={Ruler} label="Height" value={`${profile.heightCm} cm`} />
            <InfoRow icon={Cake} label="Age" value={`${profile.age} yrs`} />
            <InfoRow icon={Zap} label="Sex" value={SEX_LABELS[profile.sex]} />
            <InfoRow icon={Flame} label="Activity Level" value={ACTIVITY_LABELS[profile.activityLevel]} isLast />
          </View>
          <Text className="text-[12px]" style={{ color: colors.inkMuted }}>
            Edit these values from the Body section on your Profile.
          </Text>
        </View>
      </ScrollView>

      <BottomDock remainingCalories={remainingCalories} />
    </Screen>
  );
}
