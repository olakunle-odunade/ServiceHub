import type { ReactNode } from "react";
import { Pressable } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { twMerge } from "tailwind-merge";

interface PropsType {
  children?: ReactNode;
  iconContainer?: string;
  onPress?: () => void;
}

const CustomIcon: React.FC<PropsType> = ({onPress,children,iconContainer}) => {

  const scale = useSharedValue<number>(1)

  const animatedStyle = useAnimatedStyle(() => ({
    transform : [{scale: scale.value}]
  }))


  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => {
        scale.value = withSpring(0.97,{
           damping: 40,
            stiffness: 400
        })
      }}

      onPressOut={() => {
        scale.value = withSpring(1,{
           damping: 40,
            stiffness: 400
        })
      }}
    >
      <Animated.View style={animatedStyle} className={twMerge(`flex-row items-center justify-center gap-[10px] ${iconContainer}`)}
>
         {children}
      </Animated.View>
     
    </Pressable>
  );
};

export default CustomIcon;