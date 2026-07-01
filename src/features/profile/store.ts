import { getItem, setItem } from "@/services/storage";
import type { AISettings, UserGoals, UserProfile } from "@/types/user";

const STORAGE_KEY = "profile";

const DEFAULT_PROFILE: UserProfile = {
  name: "",
  weightKg: 70,
  heightCm: 170,
  age: 25,
  sex: "male",
  activityLevel: "moderate",
  goals: { dailyCalories: 2000, protein: 100, carbs: 200, fat: 65 },
  aiSettings: { useWebSearch: true, showSources: true },
  hasOnboarded: false,
};

type Listener = () => void;

const stored = getItem<Partial<UserProfile>>(STORAGE_KEY) ?? {};
let profile: UserProfile = {
  ...DEFAULT_PROFILE,
  ...stored,
  aiSettings: { ...DEFAULT_PROFILE.aiSettings, ...stored.aiSettings },
};
const listeners = new Set<Listener>();

function persist() {
  setItem(STORAGE_KEY, profile);
}

function emit() {
  listeners.forEach((listener) => listener());
}

export const profileStore = {
  getSnapshot(): UserProfile {
    return profile;
  },
  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  update(updates: Partial<UserProfile>) {
    profile = { ...profile, ...updates };
    persist();
    emit();
  },
  updateGoals(updates: Partial<UserGoals>) {
    profile = { ...profile, goals: { ...profile.goals, ...updates } };
    persist();
    emit();
  },
  updateAISettings(updates: Partial<AISettings>) {
    profile = { ...profile, aiSettings: { ...profile.aiSettings, ...updates } };
    persist();
    emit();
  },
  reset() {
    profile = DEFAULT_PROFILE;
    persist();
    emit();
  },
};
