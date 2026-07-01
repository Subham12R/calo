import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import OpenAI from "openai";
import { z } from "zod";

const NutritionSchema = z.object({
  meal: z.enum(["Breakfast", "Lunch", "Dinner", "Snack"]),
  calories: z.number(),
  protein: z.number(),
  carbs: z.number(),
  fat: z.number(),
  confidence: z.number(),
  foods: z.array(
    z.object({
      name: z.string(),
      calories: z.number(),
      protein: z.number(),
      carbs: z.number(),
      fat: z.number(),
      quantity: z.object({ amount: z.number(), unit: z.string() }),
    }),
  ),
});

export type NutritionEstimate = z.infer<typeof NutritionSchema>;

interface ParseNoteOptions {
  text: string;
  context?: string;
}

const SYSTEM_PROMPT =
  "You are a nutrition estimation assistant for a food-logging app called Calo. " +
  "Given a short note describing what someone ate, classify the meal and estimate " +
  "calories and macros as realistically as possible. If web context is provided, use it " +
  "to ground your estimate against real nutrition data. " +
  "Report confidence as an integer from 0 to 100 (not a 0-1 fraction) representing how " +
  "confident you are in the estimate. " +
  "For each food item, include a quantity as {amount: number, unit: string}. If the note states " +
  "an amount (e.g. \"2 slices\", \"150g\", \"1 cup\"), use that exact amount and unit. If no amount " +
  "is stated, estimate a realistic average single-serving quantity for that food.";

function buildUserPrompt({ text, context }: ParseNoteOptions): string {
  return context ? `Note: "${text}"\n\nRelevant web context:\n${context}` : `Note: "${text}"`;
}

const anthropicClient = new Anthropic();

async function parseWithAnthropic(options: ParseNoteOptions): Promise<NutritionEstimate> {
  const response = await anthropicClient.messages.parse({
    model: "claude-opus-4-8",
    max_tokens: 1024,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: buildUserPrompt(options) }],
    output_config: {
      format: zodOutputFormat(NutritionSchema),
    },
  });

  if (!response.parsed_output) {
    throw new Error("Claude returned no parsed nutrition output");
  }

  return response.parsed_output;
}

// Any OpenAI-API-compatible provider works here (OpenAI itself, Groq, etc.) —
// point OPENAI_BASE_URL at the provider's endpoint and OPENAI_MODEL at one of its models.
function getOpenAIClient(): OpenAI {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: process.env.OPENAI_BASE_URL || undefined,
  });
}

async function parseWithOpenAI(options: ParseNoteOptions): Promise<NutritionEstimate> {
  const model = process.env.OPENAI_MODEL;
  if (!model) {
    throw new Error("OPENAI_MODEL is not set — required when AI_PROVIDER=openai");
  }

  const client = getOpenAIClient();
  const jsonInstruction =
    'Respond with ONLY a single JSON object, no markdown or commentary, matching this shape: ' +
    '{"meal": "Breakfast" | "Lunch" | "Dinner" | "Snack", "calories": number, "protein": number, ' +
    '"carbs": number, "fat": number, "confidence": number, ' +
    '"foods": [{"name": string, "calories": number, "protein": number, "carbs": number, "fat": number, ' +
    '"quantity": {"amount": number, "unit": string}}]}';

  const response = await client.chat.completions.create({
    model,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: `${SYSTEM_PROMPT} ${jsonInstruction}` },
      { role: "user", content: buildUserPrompt(options) },
    ],
  });

  const raw = response.choices[0]?.message?.content;
  if (!raw) {
    throw new Error("OpenAI-compatible provider returned no content");
  }

  const parsed = NutritionSchema.safeParse(JSON.parse(raw));
  if (!parsed.success) {
    throw new Error(`OpenAI-compatible provider returned invalid nutrition JSON: ${parsed.error.message}`);
  }

  return parsed.data;
}

function roundEstimate(estimate: NutritionEstimate): NutritionEstimate {
  const confidence = estimate.confidence <= 1 ? estimate.confidence * 100 : estimate.confidence;

  return {
    ...estimate,
    calories: Math.round(estimate.calories),
    protein: Math.round(estimate.protein),
    carbs: Math.round(estimate.carbs),
    fat: Math.round(estimate.fat),
    confidence: Math.round(confidence),
    foods: estimate.foods.map((food) => ({
      ...food,
      calories: Math.round(food.calories),
      protein: Math.round(food.protein),
      carbs: Math.round(food.carbs),
      fat: Math.round(food.fat),
    })),
  };
}

export async function parseNutritionFromNote(options: ParseNoteOptions): Promise<NutritionEstimate> {
  const estimate =
    process.env.AI_PROVIDER === "openai" ? await parseWithOpenAI(options) : await parseWithAnthropic(options);

  return roundEstimate(estimate);
}
