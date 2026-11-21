import { type ReactNode } from "react";
import { Pressable, Text } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { twMerge } from "tailwind-merge";

interface PropsType {
  onPress: () => void;
  children: ReactNode;
  buttonContainer?: string;
  buttonText?: string;
}

const CustomButton: React.FC<PropsType> = ({children, onPress,buttonContainer,buttonText}) => {

  const scale = useSharedValue<number>(1)

  const animatedStyle = useAnimatedStyle(() => ({
    transform : [{scale : scale.value}]
  }))


  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => {
        scale.value = withSpring(0.97, {
            damping: 40,
            stiffness: 400
        })
      }}

      onPressOut={() => {
        scale.value= withSpring(1, {
            damping: 40,
            stiffness: 400
        })
      }}
    >
      <Animated.View style={animatedStyle}  className={twMerge(`rounded-lg bg-[#0F7660] p-[5px] ${buttonContainer}`)}>
        <Text className={twMerge(`text-white ${buttonText}`)}>
         {children}
        </Text>
      </Animated.View>
    </Pressable>
  );
};

export default CustomButton;