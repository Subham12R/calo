import { getApiBaseUrl } from "@/lib/api";
import type { NutritionSummary } from "@/types/nutrition";

export async function fetchNutrition(text: string, useWebSearch = true): Promise<NutritionSummary> {
  const response = await fetch(`${getApiBaseUrl()}/api/parse-note`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, useWebSearch }),
  });

  if (!response.ok) {
    throw new Error(`parse-note failed: ${response.status}`);
  }

  return (await response.json()) as NutritionSummary;
}
