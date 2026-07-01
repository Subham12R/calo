import { useState } from "react";
import { Pressable, ScrollView, Switch, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { Image } from "expo-image";
import {
  Activity,
  Bell,
  BarChart3,
  Cake,
  ChevronRight,
  Cpu,
  Droplet,
  Flame,
  Info,
  Leaf,
  Lock,
  PieChart,
  Target,
  User,
  Zap,
} from "lucide-react-native";
import type { LucideIcon } from "lucide-react-native";

import { Icon } from "@/components/common/Icon";
import { Screen } from "@/components/common/Screen";
import { ScreenHeader } from "@/components/common/ScreenHeader";
import { Title } from "@/components/common/Typography";
import { BottomDock } from "@/components/navigation/BottomDock";
import { colors } from "@/constants/colors";
import { ACTIVITY_LABELS, computeRecommendedCalories, SEX_LABELS } from "@/features/profile/calculator";
import { useNotes } from "@/features/notes/hooks";
import { useNotificationsEnabled } from "@/features/notifications/hooks";
import { useProfile, useUpdateGoals, useUpdateProfile } from "@/features/profile/hooks";
import type { ActivityLevel, Sex, UserGoals, UserProfile } from "@/types/user";

const ACTIVITY_OPTIONS: { value: ActivityLevel; label: string }[] = (
  ["sedentary", "light", "moderate", "active", "very_active"] as ActivityLevel[]
).map((value) => ({ value, label: ACTIVITY_LABELS[value] }));

const SEX_OPTIONS: { value: Sex; label: string }[] = (["male", "female"] as Sex[]).map((value) => ({
  value,
  label: SEX_LABELS[value],
}));

const inputStyle = { color: colors.ink, outlineWidth: 0, outlineColor: "transparent" } as const;

interface EditableRowProps {
  icon: LucideIcon;
  label: string;
  value: number;
  suffix: string;
  onCommit: (value: number) => void;
  isLast?: boolean;
}

function EditableRow({ icon, label, value, suffix, onCommit, isLast }: EditableRowProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(String(value));

  const commit = () => {
    const parsed = Number(draft);
    if (Number.isFinite(parsed) && parsed > 0) {
      onCommit(parsed);
    } else {
      setDraft(String(value));
    }
    setEditing(false);
  };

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

      {editing ? (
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
            className="text-right text-[17px]"
            style={[inputStyle, { minWidth: 44 }]}
          />
          <Text className="text-[17px]" style={{ color: colors.inkMuted }}>
            {suffix}
          </Text>
        </View>
      ) : (
        <Pressable
          onPress={() => {
            setDraft(String(value));
            setEditing(true);
          }}
          hitSlop={8}
          className="flex-row items-center gap-2 active:opacity-60"
        >
          <Text className="text-[17px]" style={{ color: colors.inkMuted }}>
            {value} {suffix}
          </Text>
          <Icon icon={ChevronRight} size={14} color={colors.inkMuted} />
        </Pressable>
      )}
    </View>
  );
}

interface SelectRowProps<T extends string> {
  icon: LucideIcon;
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  isLast?: boolean;
}

function SelectRow<T extends string>({ icon, label, value, options, onChange, isLast }: SelectRowProps<T>) {
  const current = options.find((option) => option.value === value) ?? options[0];

  const cycle = () => {
    const index = options.findIndex((option) => option.value === value);
    const next = options[(index + 1) % options.length];
    onChange(next.value);
  };

  return (
    <Pressable
      onPress={cycle}
      className="w-full flex-row items-center justify-between px-4 py-3 active:opacity-60"
      style={isLast ? undefined : { borderBottomWidth: 1, borderBottomColor: colors.divider }}
    >
      <View className="flex-row items-center gap-3">
        <Icon icon={icon} size={20} />
        <Text className="text-[17px]" style={{ color: colors.ink }}>
          {label}
        </Text>
      </View>
      <View className="flex-row items-center gap-2">
        <Text className="text-[17px]" style={{ color: colors.inkMuted }}>
          {current.label}
        </Text>
        <Icon icon={ChevronRight} size={14} color={colors.inkMuted} />
      </View>
    </Pressable>
  );
}

interface StaticRowProps {
  icon: LucideIcon;
  label: string;
  isLast?: boolean;
  onPress?: () => void;
}

function StaticRow({ icon, label, isLast, onPress }: StaticRowProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      className="w-full flex-row items-center justify-between px-4 py-3 active:opacity-60"
      style={isLast ? undefined : { borderBottomWidth: 1, borderBottomColor: colors.divider }}
    >
      <View className="flex-row items-center gap-3">
        <Icon icon={icon} size={20} />
        <Text className="text-[17px]" style={{ color: colors.ink }}>
          {label}
        </Text>
      </View>
      <Icon icon={ChevronRight} size={14} color={colors.inkMuted} />
    </Pressable>
  );
}

interface ToggleRowProps {
  icon: LucideIcon;
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
  isLast?: boolean;
}

function ToggleRow({ icon, label, value, onChange, isLast }: ToggleRowProps) {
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
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: colors.divider, true: colors.accent }}
        thumbColor={colors.surface}
      />
    </View>
  );
}

function EditableName({ profile, onCommit }: { profile: UserProfile; onCommit: (name: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile.name);

  const commit = () => {
    const trimmed = draft.trim();
    if (trimmed) {
      onCommit(trimmed);
    } else {
      setDraft(profile.name);
    }
    setEditing(false);
  };

  if (editing) {
    return (
      <TextInput
        autoFocus
        value={draft}
        onChangeText={setDraft}
        onBlur={commit}
        onSubmitEditing={commit}
        returnKeyType="done"
        selectTextOnFocus
        className="text-[20px] font-semibold"
        style={[inputStyle, { minWidth: 140 }]}
      />
    );
  }

  return (
    <Pressable
      onPress={() => {
        setDraft(profile.name);
        setEditing(true);
      }}
      className="active:opacity-60"
    >
      <Text className="text-[20px] font-semibold" style={{ color: colors.ink }}>
        {profile.name}
      </Text>
    </Pressable>
  );
}

function Avatar({ profile, onPress }: { profile: UserProfile; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      className="items-center justify-center overflow-hidden rounded-[36px] active:opacity-70"
      style={{ height: 72, width: 72, backgroundColor: colors.divider }}
    >
      {profile.avatarUri ? (
        <Image source={{ uri: profile.avatarUri }} style={{ height: 72, width: 72 }} />
      ) : (
        <Text className="text-[28px] font-medium" style={{ color: colors.inkMuted }}>
          {profile.name.charAt(0).toUpperCase()}
        </Text>
      )}
    </Pressable>
  );
}

export default function ProfileScreen() {
  const router = useRouter();
  const notes = useNotes();
  const profile = useProfile();
  const updateProfile = useUpdateProfile();
  const updateGoals = useUpdateGoals();
  const [notificationsEnabled, setNotificationsEnabled] = useNotificationsEnabled();

  const remainingCalories =
    profile.goals.dailyCalories - notes.reduce((total, note) => total + note.nutrition.calories, 0);

  const setGoal = (key: keyof UserGoals) => (value: number) => updateGoals({ [key]: value });

  const recommendedCalories = computeRecommendedCalories({
    weightKg: profile.weightKg,
    heightCm: profile.heightCm,
    age: profile.age,
    sex: profile.sex,
    activityLevel: profile.activityLevel,
  });

  const pickAvatar = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.7,
      allowsEditing: true,
      aspect: [1, 1],
    });

    const asset = result.assets?.[0];
    if (result.canceled || !asset) return;

    updateProfile({ avatarUri: asset.uri });
  };

  return (
    <Screen>
      <ScreenHeader>
        <Title>Profile</Title>
      </ScreenHeader>

      <ScrollView className="flex-1 px-6" contentContainerStyle={{ gap: 32, paddingTop: 12, paddingBottom: 180 }}>
        <View className="w-full flex-row items-center gap-4">
          <Avatar profile={profile} onPress={pickAvatar} />
          <View className="gap-1">
            <EditableName profile={profile} onCommit={(name) => updateProfile({ name })} />
            <Text className="text-[14px]" style={{ color: colors.inkMuted }}>
              {profile.goals.dailyCalories} kcal daily goal
            </Text>
          </View>
        </View>

        <View className="w-full gap-2">
          <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
            Goals
          </Text>
          <View
            className="w-full overflow-hidden rounded-[20px]"
            style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.divider }}
          >
            <EditableRow
              icon={Target}
              label="Daily Calorie Goal"
              value={profile.goals.dailyCalories}
              suffix="kcal"
              onCommit={setGoal("dailyCalories")}
            />
            <EditableRow
              icon={Leaf}
              label="Protein Target"
              value={profile.goals.protein}
              suffix="g"
              onCommit={setGoal("protein")}
            />
            <EditableRow
              icon={PieChart}
              label="Carbs Target"
              value={profile.goals.carbs}
              suffix="g"
              onCommit={setGoal("carbs")}
            />
            <EditableRow
              icon={Droplet}
              label="Fat Target"
              value={profile.goals.fat}
              suffix="g"
              onCommit={setGoal("fat")}
              isLast
            />
          </View>
        </View>

        <View className="w-full gap-2">
          <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
            Recommended
          </Text>
          <View
            className="w-full gap-3 rounded-[20px] p-4"
            style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.divider }}
          >
            <View className="flex-row items-center gap-3">
              <Icon icon={Flame} size={20} color={colors.accent} />
              <View className="flex-1 gap-1">
                <Text className="text-[17px] font-semibold" style={{ color: colors.ink }}>
                  {recommendedCalories.toLocaleString()} kcal / day
                </Text>
                <Text className="text-[12px]" style={{ color: colors.inkMuted }}>
                  Mifflin-St Jeor formula, based on your weight, height, age & activity level
                </Text>
              </View>
            </View>
            <Pressable
              onPress={() => updateGoals({ dailyCalories: recommendedCalories })}
              className="items-center justify-center rounded-2xl py-2.5 active:opacity-70"
              style={{ backgroundColor: colors.accent }}
            >
              <Text className="text-[14px] font-semibold" style={{ color: colors.surface }}>
                Use as Daily Calorie Goal
              </Text>
            </Pressable>
          </View>
        </View>

        <View className="w-full gap-2">
          <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
            Body
          </Text>
          <View
            className="w-full overflow-hidden rounded-[20px]"
            style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.divider }}
          >
            <EditableRow
              icon={Activity}
              label="Weight"
              value={profile.weightKg}
              suffix="kg"
              onCommit={(weightKg) => updateProfile({ weightKg })}
            />
            <EditableRow
              icon={User}
              label="Height"
              value={profile.heightCm}
              suffix="cm"
              onCommit={(heightCm) => updateProfile({ heightCm })}
            />
            <EditableRow
              icon={Cake}
              label="Age"
              value={profile.age}
              suffix="yrs"
              onCommit={(age) => updateProfile({ age })}
            />
            <SelectRow
              icon={Zap}
              label="Sex"
              value={profile.sex}
              options={SEX_OPTIONS}
              onChange={(sex) => updateProfile({ sex })}
            />
            <SelectRow
              icon={Flame}
              label="Activity Level"
              value={profile.activityLevel}
              options={ACTIVITY_OPTIONS}
              onChange={(activityLevel) => updateProfile({ activityLevel })}
            />
            <StaticRow icon={BarChart3} label="Body Stats" isLast onPress={() => router.push("/body-stats")} />
          </View>
        </View>

        <View className="w-full gap-2">
          <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
            App
          </Text>
          <View
            className="w-full overflow-hidden rounded-[20px]"
            style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.divider }}
          >
            <StaticRow icon={Cpu} label="AI Settings" onPress={() => router.push("/ai-settings")} />
            <ToggleRow
              icon={Bell}
              label="Meal Reminders"
              value={notificationsEnabled}
              onChange={setNotificationsEnabled}
            />
            <StaticRow icon={Lock} label="Privacy" onPress={() => router.push("/privacy")} />
            <StaticRow icon={Info} label="About" isLast onPress={() => router.push("/about")} />
          </View>
        </View>

        <Text className="w-full text-center text-[12px] font-medium" style={{ color: colors.inkMuted }}>
          Calo 1.0
        </Text>
      </ScrollView>

      <BottomDock remainingCalories={remainingCalories} />
    </Screen>
  );
}
