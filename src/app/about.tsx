import Constants from "expo-constants";
import { Image } from "expo-image";
import type { LucideIcon } from "lucide-react-native";
import { Cpu, Database } from "lucide-react-native";
import { ScrollView, Text, View } from "react-native";

import { Icon } from "@/components/common/Icon";
import { Screen } from "@/components/common/Screen";
import { ScreenHeader } from "@/components/common/ScreenHeader";
import { Title } from "@/components/common/Typography";
import { BottomDock } from "@/components/navigation/BottomDock";
import { colors } from "@/constants/colors";
import { radius } from "@/constants/radius";
import { useNotes } from "@/features/notes/hooks";
import { useProfile } from "@/features/profile/hooks";

function InfoRow({ icon, label, value, isLast }: { icon: LucideIcon; label: string; value: string; isLast?: boolean }) {
  return (
    <View
      className="w-full flex-row items-center justify-between px-4 py-3"
      style={isLast ? undefined : { borderBottomWidth: 1, borderBottomColor: colors.divider }}
    >
      <View className="flex-row items-center gap-3">
        <Icon icon={icon} size={20} />
        <Text className="text-[17px]" style={{ color: colors.ink }}>
          {label}
        </Text>
      </View>
      <Text className="text-[17px]" style={{ color: colors.inkMuted }}>
        {value}
      </Text>
    </View>
  );
}

export default function AboutScreen() {
  const notes = useNotes();
  const profile = useProfile();

  const remainingCalories =
    profile.goals.dailyCalories - notes.reduce((total, note) => total + note.nutrition.calories, 0);

  const version = Constants.expoConfig?.version ?? "1.0.0";

  return (
    <Screen>
      <ScreenHeader showBack>
        <Title>About</Title>
      </ScreenHeader>

      <ScrollView className="flex-1 px-6" contentContainerStyle={{ gap: 20, paddingTop: 12, paddingBottom: 180 }}>
        <View className="w-full items-center gap-3 py-4">
          <View
            className="items-center justify-center"
            style={{ height: 72, width: 72, borderRadius: radius.xl, backgroundColor: colors.accent }}
          >
            <Image
              source={require("../../assets/expo.icon/Assets/logo.png")}
              style={{ height: 130, width: 120 }}
              contentFit="cover"
            />
          </View>
          <Text className="text-[20px] font-semibold" style={{ color: colors.ink }}>
            Calo
          </Text>
          <Text className="text-center text-[13px]" style={{ color: colors.inkMuted }}>
            Describe what you ate, in plain language — Calo estimates calories and macros for you.
          </Text>
        </View>

        <View
          className="w-full overflow-hidden rounded-[20px]"
          style={{ backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.divider }}
        >
          <InfoRow icon={Database} label="Version" value={version} />
          <InfoRow icon={Cpu} label="AI Model" value="Calo AI" isLast />
        </View>

        <Text className="w-full text-center text-[12px] font-medium" style={{ color: colors.inkMuted }}>
          Built with Expo & Claude
        </Text>
      </ScrollView>

      <BottomDock remainingCalories={remainingCalories} />
    </Screen>
  );
}
