import { getSeedNotes } from "@/features/notes/api";
import { getItem, setItem } from "@/services/storage";
import type { Note } from "@/types/note";

const STORAGE_KEY = "notes";

type Listener = () => void;

let notes: Note[] = getItem<Note[]>(STORAGE_KEY) ?? getSeedNotes();
const listeners = new Set<Listener>();

function persist() {
  setItem(STORAGE_KEY, notes);
}

function emit() {
  listeners.forEach((listener) => listener());
}

export const notesStore = {
  getSnapshot(): Note[] {
    return notes;
  },
  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  addNote(note: Note) {
    notes = [note, ...notes];
    persist();
    emit();
  },
  updateNote(id: string, updates: Partial<Note>) {
    notes = notes.map((note) => (note.id === id ? { ...note, ...updates } : note));
    persist();
    emit();
  },
  deleteNote(id: string) {
    notes = notes.filter((note) => note.id !== id);
    persist();
    emit();
  },
  clearAll() {
    notes = [];
    persist();
    emit();
  },
};
