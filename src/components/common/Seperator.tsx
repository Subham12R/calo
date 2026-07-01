import { View } from "react-native";

import { colors } from "@/constants/colors";

export function Seperator() {
  return <View className="h-px w-full" style={{ backgroundColor: colors.divider }} />;
}
