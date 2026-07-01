import { Pressable } from "react-native";
import type { LucideIcon } from "lucide-react-native";

import { Glass } from "@/components/common/Glass";
import { Icon } from "@/components/common/Icon";
import { radius } from "@/constants/radius";

interface DockButtonProps {
  icon: LucideIcon;
  accessibilityLabel: string;
  onPress?: () => void;
}

export function DockButton({ icon, accessibilityLabel, onPress }: DockButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={12}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      className="active:opacity-60"
    >
      <Glass
        style={{
          height: 56,
          width: 56,
          borderRadius: radius.full,
          alignItems: "center",
          justifyContent: "center",
          shadowColor: "#000",
          shadowOpacity: 0.04,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 4 },
        }}
      >
        <Icon icon={icon} size={22} />
      </Glass>
    </Pressable>
  );
}
