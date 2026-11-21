import LocationPreview from "@/assets/images/LocationPreview.svg";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRouter } from "expo-router";
import { useLayoutEffect } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "../../constants/colors";
import CustomIcon from "./components/ui/buttons/customIcon";
import OnboardingDots from "./components/ui/onboarding/onboardingDots";


const GetStarted1 = () => {
  const router = useRouter();
  const navigation = useNavigation()


  const skipHandler = () => {
    router.push("/signup")
  }

   useLayoutEffect(() => {
       navigation.setOptions( {
         headerRight: () => ( <Pressable className="mx-[10px]" onPress={skipHandler}><Text>Skip</Text></Pressable>
     )
       })
     }, [navigation])


  const nextHandler = () => {
    router.push("/get-started2");
  };

 

  return (
    <>
      <View
        pointerEvents="none"
        className="absolute top-0 right-0 bottom-[200px] left-0"
      >
        <LocationPreview width="100%" height="100%" />
      </View>

      <SafeAreaView className="flex-1 ">

        <View className="flex-1 justify-end pb-[50px] ">
          <View>
            <View>
              <Text style={{color: Colors.textDark}} className="text-center text-[26px] font-semibold ">
                Discover Nearby Services
              </Text>

              <Text style={{color: Colors.textSecondary}} className="text-center text-[16px] mt-5 mx-10 mb-10">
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