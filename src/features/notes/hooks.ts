import { useCallback, useSyncExternalStore } from "react";

import { parseNote } from "@/features/nutrition/parser";
import { notesStore } from "@/features/notes/store";
import { profileStore } from "@/features/profile/store";
import type { Note } from "@/types/note";

export function useNotes(): Note[] {
  return useSyncExternalStore(notesStore.subscribe, notesStore.getSnapshot, notesStore.getSnapshot);
}

interface AddNoteResult {
  id: string;
  done: Promise<void>;
}

export function useAddNote() {
  return useCallback((text: string): AddNoteResult => {
    const id = Date.now().toString();
    const note: Note = {
      id,
      text,
      createdAt: new Date().toISOString(),
      nutrition: { meal: "Snack", calories: 0, protein: 0, carbs: 0, fat: 0, confidence: 0, foods: [] },
    };
    notesStore.addNote(note);

    const done = parseNote(text, profileStore.getSnapshot().aiSettings.useWebSearch).then((nutrition) => {
      notesStore.updateNote(id, { nutrition });
    });

    return { id, done };
  }, []);
}

export function useDeleteNote() {
  return useCallback((id: string) => {
    notesStore.deleteNote(id);
  }, []);
}

export function useUpdateNote() {
  return useCallback((id: string, updates: Partial<Note>) => {
    notesStore.updateNote(id, updates);
  }, []);
}

export function useClearNotes() {
  return useCallback(() => notesStore.clearAll(), []);
}
