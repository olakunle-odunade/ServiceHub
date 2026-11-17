
import VerifiedPreview from "@/assets/images/VerifiedPreview.svg"
import { Ionicons } from "@expo/vector-icons"
import { useRouter } from "expo-router"
import { Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import Colors from "../../constants/Colors"
import CustomButton from "./components/ui/CustomButton"
import CustomIcon from "./components/ui/CustomIcon"
import OnboardingDots from "./components/ui/onboarding/OnboardingDots"

const GetStarted2 = () => {
    const router = useRouter()

    const nextHandler = () => {
        router.push("/get-started3")
    }

    const skipHandler = () => {
        router.push("/signup")
    }

    return (
        <>
            <View className="absolute top-0 right-0 bottom-[200px] left-0">
                <VerifiedPreview height="100%" width="100%" />
            </View>

            <SafeAreaView className="flex-1">
                <View>
                    <CustomButton
                        buttonContainer="bg-transparent flex-end"       
                        buttonText="color-[Colors.primaryDark]"
                        onPress={skipHandler}
                    >
                        Skip
                    </CustomButton>
                </View>

                <View className="flex-1 justify-end pb-[50px]">
                    <Text className="text-center text-2xl font-bold px-10">
                        Choose Vetted and Rated Professionals
                    </Text>

                    <Text className="text-center text-base p-3.5">
                        Browse authentic customer ratings, real before and after work portfolios, transparent fixed pricing, and verified background credentials
                    </Text>

                    <View className="flex-row justify-around mt-[50px]">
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
