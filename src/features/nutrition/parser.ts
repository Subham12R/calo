import { estimateNutrition } from "@/features/nutrition/calculator";
import { fetchNutrition } from "@/features/nutrition/api";
import type { NutritionSummary } from "@/types/nutrition";

export async function parseNote(text: string, useWebSearch = true): Promise<NutritionSummary> {
  try {
    return await fetchNutrition(text, useWebSearch);
  } catch {
    return estimateNutrition(text);
  }
}
