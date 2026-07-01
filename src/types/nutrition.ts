export type Meal = "Breakfast" | "Lunch" | "Dinner" | "Snack";

export interface FoodQuantity {
  amount: number;
  unit: string;
}

export interface FoodItem {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  quantity: FoodQuantity;
}

export interface NutritionSource {
  title: string;
  link: string;
  domain: string;
}

export interface NutritionSummary {
  meal: Meal;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  confidence: number;
  foods: FoodItem[];
  sources?: NutritionSource[];
}
