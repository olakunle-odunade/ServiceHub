import LocationPreview from "@/assets/images/LocationPreview.svg";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "../../constants/Colors";
import CustomButton from "./components/ui/CustomButton";
import CustomIcon from "./components/ui/CustomIcon";
import OnboardingDots from "./components/ui/onboarding/OnboardingDots";

const GetStarted1 = () => {
  const router = useRouter();

  const nextHandler = () => {
    router.push("/get-started2");
  };

  const skipHandler = () => {
    router.push("/signup");
  };

  return (
    <>
      <View
        pointerEvents="none"
        className="absolute top-0 right-0 bottom-[200px] left-0"
      >
        <LocationPreview width="100%" height="100%" />
      </View>

      <SafeAreaView className="flex-1">
        <View>
          <CustomButton
            buttonContainer='text-[14px] bg-transparent items-end p-[10px]'  
            buttonText="text-black"
            onPress={skipHandler}
          >
            Skip
          </CustomButton>
        </View>

        <View className="flex-1 justify-end pb-[50px]">
          <View>
            <View>
              <Text className="text-center text-[26px] font-semibold text-black">
                Discover Nearby Services
              </Text>

              <Text className="text-center text-[16px] mt-5 mx-10 mb-10 text-black">
                Find Vetted local artisans, cleaners, plumbers, and technicians
                ready to assist within miutes right in your neighbourhood.
              </Text>
            </View>

            <View className="mt-[30px] flex-row justify-around">
              <OnboardingDots currentIndex={0} />

              <CustomIcon onPress={nextHandler}>
                <Ionicons
                  name="arrow-forward-circle"
                  size={36}
                  color={Colors.primaryDark}
                />
              </CustomIcon>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </>
  );
};

export default GetStarted1;