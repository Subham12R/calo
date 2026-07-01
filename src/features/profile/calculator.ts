import type { ActivityLevel, Sex } from "@/types/user";

// Mifflin-St Jeor: the most accurate general-population BMR formula in modern
// nutrition literature (outperforms Harris-Benedict in validation studies).
const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

export const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  sedentary: "Sedentary",
  light: "Lightly Active",
  moderate: "Moderately Active",
  active: "Active",
  very_active: "Very Active",
};

export const SEX_LABELS: Record<Sex, string> = {
  male: "Male",
  female: "Female",
};

interface BMRInput {
  weightKg: number;
  heightCm: number;
  age: number;
  sex: Sex;
}

export function computeBMR({ weightKg, heightCm, age, sex }: BMRInput): number {
  return sex === "male"
    ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
    : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
}

interface RecommendedCaloriesInput extends BMRInput {
  activityLevel: ActivityLevel;
}

export function computeRecommendedCalories(input: RecommendedCaloriesInput): number {
  return Math.round(computeBMR(input) * ACTIVITY_MULTIPLIERS[input.activityLevel]);
}

export function computeRecommendedGoals(input: RecommendedCaloriesInput) {
  const dailyCalories = computeRecommendedCalories(input);
  return {
    dailyCalories,
    protein: Math.round((dailyCalories * 0.3) / 4),
    carbs: Math.round((dailyCalories * 0.4) / 4),
    fat: Math.round((dailyCalories * 0.3) / 9),
  };
}

export function computeBMI(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

export function bmiCategory(bmi: number): string {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obese";
}
