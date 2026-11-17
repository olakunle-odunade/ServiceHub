import { type ReactNode } from "react";
import { Pressable, Text } from "react-native";
import { twMerge } from "tailwind-merge";

interface PropsType {
  onPress: () => void;
  children: ReactNode;
  buttonContainer?: string;
  buttonText?: string;
}

const CustomButton: React.FC<PropsType> = ({children, onPress,buttonContainer,buttonText}) => {
  return (
    <Pressable
      className={twMerge(`rounded-lg bg-[#0F7660] p-[10px] ${buttonContainer}`)}
      onPress={onPress}
    >
      <Text className={twMerge(`text-white ${buttonText}`)}>
        {children}
      </Text>
    </Pressable>
  );
};

export default CustomButton;