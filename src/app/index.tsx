
import CustomButton from "@/app/components/ui/CustomButton";
import WelcomePreview from "@/assets/images/WelcomePreview.svg";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";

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
      className="flex-1 justify-end ">
      <View
        pointerEvents="none"
        className="absolute top-0 right-0 bottom-[200px] left-0"
      >
        <WelcomePreview height="100%" width="100%" />
      </View>

      <Text className="text-center text-[26px] font-semibold text-black">
        Welcome to ServiceHub
      </Text>

      <Text className="text-center text-[16px] mt-5 mx-10 mb-10 text-gray-600" >
        Find trusted professionals for your everyday needs. Quality services,
        right at your fingertips.
      </Text>

      <CustomButton
        buttonContainer="h-10 items-center justify-center mb-5 w-56 mx-auto"
        onPress={getStartedHandler}
      >
        Get Started
      </CustomButton>

      <View className="flex-row items-center justify-center mb-20">
        <Text>Already have an account?</Text>

        <CustomButton
          buttonContainer="bg-transparent"
          buttonText="text-[#0F7660]"
          onPress={loginHandler}
        >
          Sign In
        </CustomButton>
      </View>
    </View>
  );
};

export default Index;
