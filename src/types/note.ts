import type { NutritionSummary } from "@/types/nutrition";

export interface Note {
  id: string;
  text: string;
  createdAt: string;
  nutrition: NutritionSummary;
}
