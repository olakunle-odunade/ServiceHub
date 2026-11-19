
import VerifiedPreview from "@/assets/images/VerifiedPreview.svg"
import { Ionicons } from "@expo/vector-icons"
import { useNavigation, useRouter } from "expo-router"
import { Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import Colors from "../../constants/Colors"
import CustomIcon from "./components/ui/CustomIcon"
import OnboardingDots from "./components/ui/onboarding/OnboardingDots"

const GetStarted2 = () => {
    const router = useRouter()
    const navigation = useNavigation()

    const skipHandler = () => {
     router.push("/signup")
    }

   

    const nextHandler = () => {
        router.push("/get-started3")
    }

 

    return (
        <>
         {/* <Stack.Screen options={{
        headerRight : () => (
        <Pressable onPress={skipHandler}><Text>Skip</Text></Pressable>
        )

    }}
    /> */}
            <View className="absolute top-0 right-0 bottom-[200px] left-0 bg-[#f2f2f2]">
                <VerifiedPreview height="100%" width="100%" />
            </View>

            <SafeAreaView className="flex-1 ">
                <View className="flex-1 justify-end pb-[50px]">
                    <Text className="text-center text-[26px] font-semibold text-black">
                        Choose Rated Professionals
                    </Text>

                    <Text className="text-center text-[16px] mt-5 mx-10 mb-10 text-black">
                        Browse authentic customer ratings, real before and after work portfolios, transparent fixed pricing, and verified background credentials
                    </Text>

                    <View className="flex-row justify-around mt-[30px]">
                        <OnboardingDots currentIndex={1} />

                        <CustomIcon onPress={nextHandler}>
                            <Ionicons
                                name="arrow-forward-circle"
                                size={36}
                                color={Colors.primaryDark}
                            />
                        </CustomIcon>
                    </View>
                </View>
            </SafeAreaView>
        </>
    )
}

export default GetStarted2
