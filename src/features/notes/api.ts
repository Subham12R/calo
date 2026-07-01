import type { Note } from "@/types/note";

function timeToday(hours: number, minutes: number) {
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
}

function timeYesterday(hours: number, minutes: number) {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
}

export function getSeedNotes(): Note[] {
  return [
    {
      id: "1",
      text: "Just had a matcha latte and an almond croissant at Blue Bottle.",
      createdAt: timeToday(10, 14),
      nutrition: {
        meal: "Breakfast",
        calories: 420,
        protein: 8,
        carbs: 52,
        fat: 18,
        confidence: 88,
        foods: [
          { name: "Matcha latte", calories: 190, protein: 6, carbs: 22, fat: 6 },
          { name: "Almond croissant", calories: 230, protein: 2, carbs: 30, fat: 12 },
        ],
      },
    },
    {
      id: "2",
      text: "Had a KFC Big Meal for lunch - the one with coleslaw.",
      createdAt: timeToday(13, 32),
      nutrition: {
        meal: "Lunch",
        calories: 945,
        protein: 41,
        carbs: 88,
        fat: 44,
        confidence: 92,
        foods: [
          { name: "KFC Original Recipe", calories: 480, protein: 35, carbs: 14, fat: 22, quantity: "2 pcs" },
          { name: "Fries", calories: 320, protein: 4, carbs: 40, fat: 15, quantity: "medium" },
          { name: "Coleslaw", calories: 100, protein: 2, carbs: 12, fat: 7, quantity: "side" },
          { name: "Pepsi", calories: 45, protein: 0, carbs: 22, fat: 0, quantity: "medium" },
        ],
      },
    },
    {
      id: "3",
      text: "Greek yogurt with berries for breakfast.",
      createdAt: timeYesterday(8, 45),
      nutrition: {
        meal: "Breakfast",
        calories: 215,
        protein: 18,
        carbs: 22,
        fat: 5,
        confidence: 95,
        foods: [{ name: "Greek yogurt with berries", calories: 215, protein: 18, carbs: 22, fat: 5 }],
      },
    },
  ];
}
