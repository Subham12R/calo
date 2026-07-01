import { ScrollView, Switch, Text, View } from "react-native";
import { Cpu, Globe, Link2 } from "lucide-react-native";
import type { LucideIcon } from "lucide-react-native";

import { Icon } from "@/components/common/Icon";
import { Screen } from "@/components/common/Screen";
import { ScreenHeader } from "@/components/common/ScreenHeader";
import { Title } from "@/components/common/Typography";
import { BottomDock } from "@/components/navigation/BottomDock";
import { colors } from "@/constants/colors";
import { useNotes } from "@/features/notes/hooks";
import { useProfile, useUpdateAISettings } from "@/features/profile/hooks";

interface ToggleRowProps {
  icon: LucideIcon;
  label: string;
  description: string;
  value: boolean;
  onChange: (value: boolean) => void;
  isLast?: boolean;
}

function ToggleRow({ icon, label, description, value, onChange, isLast }: ToggleRowProps) {
  return (
    <View
      className="w-full flex-row items-center gap-3 px-4 py-3"
      style={isLast ? undefined : { borderBottomWidth: 1, borderBottomColor: colors.divider }}
    >
      <Icon icon={icon} size={20} />
      <View className="flex-1 gap-0.5">
        <Text className="text-[17px]" style={{ color: colors.ink }}>
          {label}
        </Text>
        <Text className="text-[12px]" style={{ color: colors.inkMuted }}>
          {description}
        </Text>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: colors.divider, true: colors.accent }}
        thumbColor={colors.surface}
      />
    </View>
  );
}

export default function AISettingsScreen() {
  const notes = useNotes();
  const profile = useProfile();
  const updateAISettings = useUpdateAISettings();

  const remainingCalories =
    profile.goals.dailyCalories - notes.reduce((total, note) => total + note.nutrition.calories, 0);

  return (
    <Screen>
      <ScreenHeader showBack>
        <Title>AI Settings</Title>
      </ScreenHeader>

      <ScrollView className="flex-1 px-6" contentContainerStyle={{ gap: 20, paddingTop: 12, paddingBottom: 180 }}>
        <View
          className="w-full flex-row items-center  rounded-[20px] p-4"
          style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.divider }}
        >
        
          <View className="flex-1 gap-1">
            <Text className="text-[17px] font-semibold" style={{ color: colors.ink }}>
              Calo AI
            </Text>
            <Text className="text-[12px]" style={{ color: colors.inkMuted }}>
              Estimates calories and macros from what you describe
            </Text>
          </View>
        </View>

        <View className="w-full gap-2">
          <Text className="text-[13px] font-medium" style={{ color: colors.inkMuted }}>
            Grounding
          </Text>
          <View
            className="w-full overflow-hidden rounded-[20px]"
            style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.divider }}
          >
            <ToggleRow
              icon={Globe}
              label="Web Search Grounding"
              description="Look up real nutrition facts before estimating a note"
              value={profile.aiSettings.useWebSearch}
              onChange={(useWebSearch) => updateAISettings({ useWebSearch })}
            />
            <ToggleRow
              icon={Link2}
              label="Show Sources"
              description="Display the web sources used for an estimate"
              value={profile.aiSettings.showSources}
              onChange={(showSources) => updateAISettings({ showSources })}
              isLast
            />
          </View>
          <Text className="text-[12px]" style={{ color: colors.inkMuted }}>
            Turning off web search makes estimates faster but less grounded in real nutrition data.
          </Text>
        </View>
      </ScrollView>

      <BottomDock remainingCalories={remainingCalories} />
    </Screen>
  );
}
