import type { NutritionSummary } from "@/types/nutrition";

export function estimateNutrition(text: string): NutritionSummary {
  const words = Math.max(1, text.trim().split(/\s+/).length);
  const calories = Math.min(900, 120 + words * 35);
  const protein = Math.round((calories * 0.18) / 4);
  const carbs = Math.round((calories * 0.5) / 4);
  const fat = Math.round((calories * 0.32) / 9);

  return {
    meal: "Snack",
    calories,
    protein,
    carbs,
    fat,
    confidence: 55,
    foods: [{ name: text, calories, protein, carbs, fat, quantity: { amount: 1, unit: "serving" } }],
  };
}
