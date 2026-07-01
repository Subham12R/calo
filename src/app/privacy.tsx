import { Alert, Platform, Pressable, ScrollView, Text, View } from "react-native";
import { Database, RotateCcw, ShieldCheck, Trash2 } from "lucide-react-native";
import type { LucideIcon } from "lucide-react-native";

import { Icon } from "@/components/common/Icon";
import { Screen } from "@/components/common/Screen";
import { ScreenHeader } from "@/components/common/ScreenHeader";
import { Title } from "@/components/common/Typography";
import { BottomDock } from "@/components/navigation/BottomDock";
import { colors } from "@/constants/colors";
import { useClearNotes, useNotes } from "@/features/notes/hooks";
import { useProfile, useResetProfile } from "@/features/profile/hooks";

function confirm(title: string, message: string, onConfirm: () => void) {
  if (Platform.OS === "web") {
    if (window.confirm(`${title}\n\n${message}`)) onConfirm();
    return;
  }

  Alert.alert(title, message, [
    { text: "Cancel", style: "cancel" },
    { text: "Continue", style: "destructive", onPress: onConfirm },
  ]);
}

function DestructiveRow({
  icon,
  label,
  description,
  onPress,
  isLast,
}: {
  icon: LucideIcon;
  label: string;
  description: string;
  onPress: () => void;
  isLast?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="w-full flex-row items-center gap-3 px-4 py-3 active:opacity-60"
      style={isLast ? undefined : { borderBottomWidth: 1, borderBottomColor: colors.divider }}
    >
      <Icon icon={icon} size={20} color={colors.danger} />
      <View className="flex-1 gap-0.5">
        <Text className="text-[17px]" style={{ color: colors.danger }}>
          {label}
        </Text>
        <Text className="text-[12px]" style={{ color: colors.inkMuted }}>
          {description}
        </Text>
      </View>
    </Pressable>
  );
}

export default function PrivacyScreen() {
  const notes = useNotes();
  const profile = useProfile();
  const clearNotes = useClearNotes();
  const resetProfile = useResetProfile();

  const remainingCalories =
    profile.goals.dailyCalories - notes.reduce((total, note) => total + note.nutrition.calories, 0);

  return (
    <Screen>
      <ScreenHeader showBack>
        <Title>Privacy</Title>
      </ScreenHeader>

      <ScrollView className="flex-1 px-6" contentContainerStyle={{ gap: 20, paddingTop: 12, paddingBottom: 180 }}>
        <View
          className="w-full gap-3 rounded-[20px] p-4"
          style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.divider }}
        >
          <View className="flex-row items-center gap-3">
            <Icon icon={ShieldCheck} size={20} color={colors.accent} />
            <Text className="text-[17px] font-semibold" style={{ color: colors.ink }}>
              Your data stays on this device
            </Text>
          </View>
          <Text className="text-[13px] leading-[19px]" style={{ color: colors.inkMuted }}>
            Notes, nutrition estimates, and your profile are stored locally and never leave your device except when
            parsing a note: the note text is sent to Anthropic to estimate nutrition, and, if Web Search Grounding
            is enabled, to Serper to look up real nutrition facts.
          </Text>
        </View>

        <View className="w-full gap-2">
          <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
            Data
          </Text>
          <View
            className="w-full overflow-hidden rounded-[20px]"
            style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.divider }}
          >
            <DestructiveRow
              icon={Trash2}
              label="Clear All Notes"
              description={`Delete all ${notes.length} logged note${notes.length === 1 ? "" : "s"} from this device`}
              onPress={() =>
                confirm("Clear all notes?", "This permanently deletes every logged note. This can't be undone.", clearNotes)
              }
            />
            <DestructiveRow
              icon={RotateCcw}
              label="Reset Profile"
              description="Reset your name, goals, and body stats to defaults"
              onPress={() =>
                confirm("Reset profile?", "This resets your profile and goals to their defaults.", resetProfile)
              }
              isLast
            />
          </View>
        </View>

        <View className="w-full flex-row items-center gap-3 rounded-[20px] p-4" style={{ backgroundColor: colors.card }}>
          <Icon icon={Database} size={18} color={colors.inkMuted} />
          <Text className="flex-1 text-[12px]" style={{ color: colors.inkMuted }}>
            Storage is local-only (MMKV). Uninstalling the app removes all data.
          </Text>
        </View>
      </ScrollView>

      <BottomDock remainingCalories={remainingCalories} />
    </Screen>
  );
}
