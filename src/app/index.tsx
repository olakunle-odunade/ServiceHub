
import CustomButton from "@/app/components/ui/CustomButton";
import WelcomePreview from "@/assets/images/WelcomePreview.svg";
import { useRouter } from "expo-router";
import { Image, Text, View } from "react-native";
import Colors from "../../constants/Colors";

const Index = () => {
  const router = useRouter();

  const getStartedHandler = () => {
    router.push("/get-started1");
  };

  const loginHandler = () => {
    router.push("/login");
  };

  return (
    <View
      className="flex-1 justify-end pb-[100px]"
      style={{ backgroundColor: Colors.background }}
    >
      <Image
        source={require("@/assets/images/WelcomeBackground.jpg")}
        className="absolute inset-0 h-full w-full"
        resizeMode="cover"
      />

      <View
        pointerEvents="none"
        className="absolute top-0 right-0 bottom-[200px] left-0"
      >
        <WelcomePreview height="100%" width="100%" />
      </View>

      <Text
        className="text-center text-[24px] font-bold"
        style={{ color: Colors.textDark }}
      >
        Welcome to ServiceHub
      </Text>

      <Text
        className="p-[14px] text-center text-[16px]"
        style={{ color: Colors.textDark }}
      >
        Find trusted professionals for your everyday needs. Quality services,
        right at your fingertips.
      </Text>

      <CustomButton
        buttonContainer="mx-auto"
        onPress={getStartedHandler}
      >
        Get Started
      </CustomButton>

      <View className="flex-row items-center justify-center">
        <Text>Already have an account?</Text>

        <CustomButton
          buttonContainer="bg-transparent"
          buttonText={`text-[${Colors.primary}]`}
          onPress={loginHandler}
        >
          Sign In
        </CustomButton>
      </View>
    </View>
  );
};

export default Index;
