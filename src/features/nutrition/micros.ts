export interface MicronutrientEstimate {
  fiber: number;
  sugar: number;
  sodium: number;
  vitaminC: number;
  iron: number;
  calcium: number;
}

interface MacroTotals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

// Rough proportional estimates derived from macro totals — the app has no
// per-ingredient micronutrient data, so these are illustrative, not clinical.
export function estimateMicronutrients(totals: MacroTotals): MicronutrientEstimate {
  return {
    fiber: Math.round(totals.carbs * 0.12),
    sugar: Math.round(totals.carbs * 0.3),
    sodium: Math.round(totals.calories * 0.7),
    vitaminC: Math.round(totals.carbs * 0.4),
    iron: Math.round(totals.protein * 0.06 * 10) / 10,
    calcium: Math.round(totals.protein * 3.5),
  };
}
