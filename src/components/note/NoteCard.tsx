import { Text, View } from "react-native";

import { AIResponse } from "@/components/ai/AIResponse";
import { AITyping } from "@/components/ai/AITyping";
import { Seperator } from "@/components/common/Seperator";
import { colors } from "@/constants/colors";
import { formatNoteTimestamp } from "@/lib/dayjs";
import type { Note } from "@/types/note";

interface NoteCardProps {
  note: Note;
  isPending?: boolean;
  animateResponse?: boolean;
}

export function NoteCard({ note, isPending = false, animateResponse = false }: NoteCardProps) {
  return (
    <View className="w-full gap-4 pb-8">
      <View className="w-full items-end gap-1">
        {note.text ? (
          <Text className="text-right text-[17px] leading-[25px]" style={{ color: colors.ink }}>
            {note.text}
          </Text>
        ) : null}
        <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
          {formatNoteTimestamp(note.createdAt)}
        </Text>
      </View>

      {isPending ? (
        <AITyping />
      ) : (
        <AIResponse noteId={note.id} noteText={note.text} nutrition={note.nutrition} animate={animateResponse} />
      )}

      <Seperator />
    </View>
  );
}
