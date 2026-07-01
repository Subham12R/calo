import type { LucideIcon } from "lucide-react-native";

import { colors } from "@/constants/colors";

interface IconProps {
  icon: LucideIcon;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function Icon({ icon: IconComponent, size = 22, color = colors.icon, strokeWidth = 1.75 }: IconProps) {
  return <IconComponent size={size} color={color} strokeWidth={strokeWidth} />;
}
