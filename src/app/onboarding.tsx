import { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, type TextInputProps, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Image } from "expo-image";
import { Check, ChevronLeft } from "lucide-react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

import { Icon } from "@/components/common/Icon";
import { colors } from "@/constants/colors";
import { computeRecommendedGoals, SEX_LABELS } from "@/features/profile/calculator";
import { useUpdateGoals, useUpdateProfile } from "@/features/profile/hooks";
import type { ActivityLevel, Sex } from "@/types/user";

const TOTAL_STEPS = 4;

const ACTIVITY_OPTIONS: { value: ActivityLevel; label: string; hint: string }[] = [
  { value: "sedentary", label: "Sedentary", hint: "Little or no exercise" },
  { value: "light", label: "Lightly Active", hint: "Exercise 1-3 days/week" },
  { value: "moderate", label: "Moderately Active", hint: "Exercise 3-5 days/week" },
  { value: "active", label: "Active", hint: "Exercise 6-7 days/week" },
  { value: "very_active", label: "Very Active", hint: "Hard exercise daily" },
];

const inputStyle = { color: colors.ink, outlineWidth: 0, outlineColor: "transparent" } as const;

function FormField({ label, style, ...props }: { label: string } & TextInputProps) {
  return (
    <View className="w-full gap-2">
      <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
        {label}
      </Text>
      <TextInput
        placeholderTextColor={colors.placeholder}
        className="w-full rounded-2xl px-4 py-3 text-[17px]"
        style={[inputStyle, { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.divider }, style]}
        {...props}
      />
    </View>
  );
}

function SexPicker({ value, onChange }: { value: Sex; onChange: (sex: Sex) => void }) {
  return (
    <View className="w-full flex-row gap-3">
      {(["male", "female"] as Sex[]).map((option) => {
        const selected = value === option;
        return (
          <Pressable
            key={option}
            onPress={() => onChange(option)}
            className="flex-1 items-center rounded-2xl py-3 active:opacity-70"
            style={{
              backgroundColor: selected ? colors.accent : colors.surface,
              borderWidth: 1,
              borderColor: selected ? colors.accent : colors.divider,
            }}
          >
            <Text className="text-[16px] font-semibold" style={{ color: selected ? colors.surface : colors.ink }}>
              {SEX_LABELS[option]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function ActivityPicker({ value, onChange }: { value: ActivityLevel; onChange: (level: ActivityLevel) => void }) {
  return (
    <View className="w-full gap-2">
      {ACTIVITY_OPTIONS.map((option) => {
        const selected = value === option.value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            className="w-full flex-row items-center justify-between rounded-2xl px-4 py-3 active:opacity-70"
            style={{
              backgroundColor: selected ? "rgba(59, 130, 246, 0.08)" : colors.surface,
              borderWidth: 1,
              borderColor: selected ? colors.accent : colors.divider,
            }}
          >
            <View className="gap-0.5">
              <Text className="text-[15px] font-semibold" style={{ color: colors.ink }}>
                {option.label}
              </Text>
              <Text className="text-[12px]" style={{ color: colors.inkMuted }}>
                {option.hint}
              </Text>
            </View>
            {selected ? <Icon icon={Check} size={18} color={colors.accent} /> : null}
          </Pressable>
        );
      })}
    </View>
  );
}

function MacroChip({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <View
      className="flex-1 items-center gap-1 rounded-2xl py-4"
      style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.divider }}
    >
      <View className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
      <Text className="text-[17px] font-semibold" style={{ color: colors.ink }}>
        {value}g
      </Text>
      <Text className="text-[12px]" style={{ color: colors.inkMuted }}>
        {label}
      </Text>
    </View>
  );
}

export default function OnboardingScreen() {
  const router = useRouter();
  const updateProfile = useUpdateProfile();
  const updateGoals = useUpdateGoals();

  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [sex, setSex] = useState<Sex>("male");
  const [age, setAge] = useState("25");
  const [weightKg, setWeightKg] = useState("70");
  const [heightCm, setHeightCm] = useState("170");
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>("moderate");

  const ageNum = Number(age);
  const weightNum = Number(weightKg);
  const heightNum = Number(heightCm);

  const recommended = computeRecommendedGoals({
    weightKg: weightNum || 70,
    heightCm: heightNum || 170,
    age: ageNum || 25,
    sex,
    activityLevel,
  });

  const canContinueStep1 = name.trim().length > 0 && Number.isFinite(ageNum) && ageNum > 0;
  const canContinueStep2 = Number.isFinite(weightNum) && weightNum > 0 && Number.isFinite(heightNum) && heightNum > 0;
  const isBlocked = (step === 1 && !canContinueStep1) || (step === 2 && !canContinueStep2);

  const finish = () => {
    updateProfile({
      name: name.trim(),
      sex,
      age: ageNum,
      weightKg: weightNum,
      heightCm: heightNum,
      activityLevel,
      hasOnboarded: true,
    });
    updateGoals(recommended);
    router.replace("/");
  };

  return (
    <View className="flex-1" style={{ backgroundColor: colors.surface }}>
      <SafeAreaView style={{ flex: 1 }}>
        <View className="w-full flex-row items-center px-6" style={{ height: 44 }}>
          {step > 0 ? (
            <Pressable onPress={() => setStep((s) => s - 1)} hitSlop={12} className="active:opacity-60">
              <Icon icon={ChevronLeft} size={24} />
            </Pressable>
          ) : (
            <View style={{ width: 24 }} />
          )}
          <View className="flex-1 flex-row items-center justify-center gap-2">
            {step > 0
              ? Array.from({ length: TOTAL_STEPS - 1 }).map((_, index) => (
                  <View
                    key={index}
                    className="h-1.5 rounded-full"
                    style={{ width: 28, backgroundColor: index < step ? colors.accent : colors.divider }}
                  />
                ))
              : null}
          </View>
          <View style={{ width: 24 }} />
        </View>

        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
          <ScrollView
            className="flex-1 px-6"
            contentContainerStyle={{ flexGrow: 1, justifyContent: "center", gap: 28, paddingVertical: 24 }}
            keyboardShouldPersistTaps="handled"
          >
            {step === 0 ? (
              <Animated.View entering={FadeIn.duration(300)} className="items-center gap-4">
                <Image
                  source={require("../../assets/expo.icon/Assets/logo.png")}
                  style={{ height: 96, width: 96 }}
                  contentFit="contain"
                />
                <Text className="text-center text-[32px] font-semibold" style={{ color: colors.ink }}>
                  Welcome to Calo
                </Text>
                <Text className="text-center text-[16px] leading-[23px]" style={{ color: colors.inkMuted }}>
                  Log meals in plain English and let AI estimate your calories and macros — no manual food
                  searches.
                </Text>
              </Animated.View>
            ) : null}

            {step === 1 ? (
              <Animated.View entering={FadeIn.duration(300)} exiting={FadeOut.duration(150)} className="gap-5">
                <View className="gap-2">
                  <Text className="text-[26px] font-semibold" style={{ color: colors.ink }}>
                    About you
                  </Text>
                  <Text className="text-[15px]" style={{ color: colors.inkMuted }}>
                    This helps us personalize your daily goals.
                  </Text>
                </View>
                <FormField
                  label="Name"
                  value={name}
                  onChangeText={setName}
                  placeholder="Your name"
                  autoFocus
                  returnKeyType="next"
                />
                <View className="gap-2">
                  <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
                    Sex
                  </Text>
                  <SexPicker value={sex} onChange={setSex} />
                </View>
                <FormField label="Age" value={age} onChangeText={setAge} placeholder="25" keyboardType="numeric" />
              </Animated.View>
            ) : null}

            {step === 2 ? (
              <Animated.View entering={FadeIn.duration(300)} exiting={FadeOut.duration(150)} className="gap-5">
                <View className="gap-2">
                  <Text className="text-[26px] font-semibold" style={{ color: colors.ink }}>
                    Your body
                  </Text>
                  <Text className="text-[15px]" style={{ color: colors.inkMuted }}>
                    We use this with the Mifflin-St Jeor formula to estimate your needs.
                  </Text>
                </View>
                <View className="flex-row gap-3">
                  <View className="flex-1">
                    <FormField label="Weight (kg)" value={weightKg} onChangeText={setWeightKg} keyboardType="numeric" />
                  </View>
                  <View className="flex-1">
                    <FormField label="Height (cm)" value={heightCm} onChangeText={setHeightCm} keyboardType="numeric" />
                  </View>
                </View>
                <View className="gap-2">
                  <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
                    Activity Level
                  </Text>
                  <ActivityPicker value={activityLevel} onChange={setActivityLevel} />
                </View>
              </Animated.View>
            ) : null}

            {step === 3 ? (
              <Animated.View entering={FadeIn.duration(300)} className="gap-5">
                <View className="gap-2">
                  <Text className="text-[26px] font-semibold" style={{ color: colors.ink }}>
                    Your daily goals
                  </Text>
                  <Text className="text-[15px]" style={{ color: colors.inkMuted }}>
                    Based on your info — you can adjust these anytime in Profile.
                  </Text>
                </View>
                <View className="w-full items-center gap-1 rounded-[24px] py-6" style={{ backgroundColor: colors.card }}>
                  <Text className="text-[15px] font-medium" style={{ color: colors.inkMuted }}>
                    Daily Calories
                  </Text>
                  <Text className="text-[48px] font-bold" style={{ color: colors.ink }}>
                    {recommended.dailyCalories.toLocaleString()}
                  </Text>
                </View>
                <View className="w-full flex-row gap-3">
                  <MacroChip label="Protein" value={recommended.protein} color={colors.macro.protein} />
                  <MacroChip label="Carbs" value={recommended.carbs} color={colors.macro.carbs} />
                  <MacroChip label="Fat" value={recommended.fat} color={colors.macro.fat} />
                </View>
              </Animated.View>
            ) : null}
          </ScrollView>

          <View className="w-full px-6 pb-4 pt-2">
            <Pressable
              disabled={isBlocked}
              onPress={() => (step === TOTAL_STEPS - 1 ? finish() : setStep((s) => s + 1))}
              className="w-full items-center justify-center rounded-2xl py-4 active:opacity-80"
              style={{ backgroundColor: colors.accent, opacity: isBlocked ? 0.4 : 1 }}
            >
              <Text className="text-[17px] font-semibold" style={{ color: colors.surface }}>
                {step === 0 ? "Get Started" : step === TOTAL_STEPS - 1 ? "Start Tracking" : "Continue"}
              </Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
