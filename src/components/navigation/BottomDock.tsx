import { View } from "react-native";
import { useRouter } from "expo-router";
import { Calendar, User } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { DockButton } from "@/components/navigation/DockButton";
import { RemainingCalories } from "@/components/navigation/RemainingCalories";

interface BottomDockProps {
  remainingCalories: number;
  onCenterPress?: () => void;
}

export function BottomDock({ remainingCalories, onCenterPress }: BottomDockProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View
      pointerEvents="box-none"
      className="absolute inset-x-0 bottom-0 flex-row items-center justify-between px-5"
      style={{ paddingBottom: insets.bottom + 12 }}
    >
      <DockButton icon={User} accessibilityLabel="Profile" onPress={() => router.push("/profile")} />
      <RemainingCalories value={remainingCalories} onPress={onCenterPress ?? (() => router.push("/"))} />
      <DockButton icon={Calendar} accessibilityLabel="Calendar" onPress={() => router.push("/calendar")} />
    </View>
  );
}
