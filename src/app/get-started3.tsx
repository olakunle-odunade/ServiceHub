
import BookingPreview from "@/assets/images/BookingPreview.svg"
import { Ionicons } from "@expo/vector-icons"
import { useNavigation, useRouter } from "expo-router"
import { useLayoutEffect } from "react"
import { Pressable, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import Colors from "../../constants/colors"
import CustomIcon from "./components/ui/buttons/customIcon"
import OnboardingDots from "./components/ui/onboarding/onboardingDots"




const GetStarted3 = () => {
    const router = useRouter()
    const navigation = useNavigation()
 

    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => (<Pressable onPress={() => router.push("/get-started2")}><Ionicons name="arrow-back" size={28} color={Colors.primaryDark}/></Pressable>)
        })

    }, [navigation])

    return (
        <>
            <View className="absolute top-0 right-0 bottom-[200px] left-0">
                <BookingPreview height="100%" width="100%" />
            </View>

            <SafeAreaView className="flex-1">
                <View className="flex-1 justify-end pb-[50px]">
                    <Text style={{color: Colors.textDark}} className="text-center text-[26px] font-semibold ">
                        Book With Confidence
                    </Text>

                    <Text style={{color: Colors.textSecondary}} className="text-center text-[16px] mt-5 mx-10 mb-10 text-black">
                        Schedule arrival window that fit your day, track your artisan in real-time, and release payment securely only after the job is completed
                    </Text>

                    <View className="flex-row justify-around mt-[30px]">
                        <OnboardingDots currentIndex={2} />
                        <CustomIcon onPress={() => router.push("/signup")}>
                            <Ionicons
                                name="arrow-forward-circle"
                                size={40}
                                color={Colors.primaryDark}
                            />
                        </CustomIcon>
                    </View>
                </View>
            </SafeAreaView>
        </>
    )
}

export default GetStarted3
