import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { BlurView } from "expo-blur";
import { ChevronLeft } from "lucide-react-native";
import { useRouter } from "expo-router";

import { Icon } from "@/components/common/Icon";

interface ScreenHeaderProps {
  children: ReactNode;
  showBack?: boolean;
  right?: ReactNode;
}

export function ScreenHeader({ children, showBack = false, right }: ScreenHeaderProps) {
  const router = useRouter();

  return (
    <BlurView intensity={60} tint="light" style={{ overflow: "hidden" }}>
      <View className="flex-row items-center gap-3 px-6 pb-2 pt-3">
        {showBack ? (
          <Pressable onPress={() => router.back()} hitSlop={12} className="active:opacity-60">
            <Icon icon={ChevronLeft} size={24} />
          </Pressable>
        ) : null}
        <View className="flex-1">{children}</View>
        {right}
      </View>
    </BlurView>
  );
}
