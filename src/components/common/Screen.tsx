import { SafeAreaView, type SafeAreaViewProps } from "react-native-safe-area-context";

export function Screen({ className = "", children, ...props }: SafeAreaViewProps) {
  return (
    <SafeAreaView className={`flex-1 bg-[#ffffff] ${className}`} {...props}>
      {children}
    </SafeAreaView>
  );
}
