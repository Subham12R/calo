import type { Note } from "@/types/note";

export function computeStreak(notes: Note[]): number {
  const daysWithNotes = new Set(notes.map((note) => new Date(note.createdAt).toDateString()));

  const cursor = new Date();
  if (!daysWithNotes.has(cursor.toDateString())) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (daysWithNotes.has(cursor.toDateString())) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}
