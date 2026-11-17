import { type ReactNode } from "react";
import { Image, Pressable, Text, type ImageStyle, type StyleProp } from "react-native";
import Colors from "../../../../constants/Colors";

interface PropType {
  style?: StyleProp<ImageStyle>;
  children?: ReactNode;
  onPress?: () => void;
}

const Logo: React.FC<PropType> = ({ style, children, onPress }) => {
  return (
    <Pressable
      className="my-[15px] flex-row items-center gap-[5px]"
      onPress={onPress}
    >
      <Image
        className=""
        style={style}
        source={require("@/assets/images/logo.png")}
      />
      <Text
        className="text-[18px] font-bold"
        style={{ color: Colors.primaryDark }}
      >
        {children}
      </Text>
    </Pressable>
  );
};

export default Logo;