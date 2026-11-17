import type { ReactNode } from "react";
import { Pressable } from "react-native";
import { twMerge } from "tailwind-merge";

interface PropsType {
  children?: ReactNode;
  iconContainer?: string;
  onPress?: () => void;
}

const CustomIcon: React.FC<PropsType> = ({onPress,children,iconContainer}) => {
  return (
    <Pressable
      onPress={onPress}
      className={twMerge(`flex-row items-center justify-center gap-[10px] ${iconContainer}`)}
    >
      {children}
    </Pressable>
  );
};

export default CustomIcon;