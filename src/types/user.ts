export type Sex = "male" | "female";

export type ActivityLevel = "sedentary" | "light" | "moderate" | "active" | "very_active";

export interface UserGoals {
  dailyCalories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface AISettings {
  useWebSearch: boolean;
  showSources: boolean;
}

export interface UserProfile {
  name: string;
  avatarUri?: string;
  weightKg: number;
  heightCm: number;
  age: number;
  sex: Sex;
  activityLevel: ActivityLevel;
  goals: UserGoals;
  notificationsEnabled: boolean;
  aiSettings: AISettings;
}
