import { Text, type TextProps } from "react-native";

export function Title({ className = "", ...props }: TextProps) {
  return (
    <Text
      className={`text-[34px] font-semibold leading-[41px] text-black ${className}`}
      {...props}
    />
  );
}

export function Body({ className = "", ...props }: TextProps) {
  return (
    <Text
      className={`text-[17px] leading-[25px] text-black ${className}`}
      {...props}
    />
  );
}

export function Caption({ className = "", ...props }: TextProps) {
  return (
    <Text
      className={`text-[13px] font-medium leading-[18px] text-[#6B7280] ${className}`}
      {...props}
    />
  );
}
