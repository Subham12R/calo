import { z } from "zod";

import { parseNutritionFromNote } from "@/services/ai";
import { searchFoodContext, type FoodSearchResult } from "@/services/search";

const RequestSchema = z.object({ text: z.string().min(1).max(500), useWebSearch: z.boolean().default(true) });

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { text, useWebSearch } = RequestSchema.parse(body);

    let results: FoodSearchResult[] = [];
    if (useWebSearch) {
      try {
        results = await searchFoodContext(text);
      } catch {
        results = [];
      }
    }

    const context =
      results.length > 0 ? results.map((result) => `${result.title}: ${result.snippet}`).join("\n") : undefined;

    const nutrition = await parseNutritionFromNote({ text, context });
    const sources = results.map(({ title, link, domain }) => ({ title, link, domain }));

    return Response.json({ ...nutrition, sources });
  } catch (error) {
    console.error("parse-note error:", error);
    return Response.json({ error: "Failed to parse note" }, { status: 500 });
  }
}
