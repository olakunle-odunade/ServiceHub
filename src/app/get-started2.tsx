
import VerifiedPreview from "@/assets/images/VerifiedPreview.svg"
import { Ionicons } from "@expo/vector-icons"
import { useNavigation, useRouter } from "expo-router"
import { useLayoutEffect } from "react"
import { Pressable, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import Colors from "../../constants/colors"
import CustomIcon from "./components/ui/buttons/customIcon"
import OnboardingDots from "./components/ui/onboarding/onboardingDots"

const GetStarted2 = () => {
    const router = useRouter()
    const navigation = useNavigation()

   
     useLayoutEffect(() => {
       navigation.setOptions( {
         headerRight: () => ( <Pressable className="mx-[10px]" onPress={() => router.push("/signup")}><Text className="text-lg">Skip</Text></Pressable>),
         headerLeft: () => (<Pressable onPress={() => router.push("/get-started1")}><Ionicons name="arrow-back" size={28} color={Colors.primaryDark} /></Pressable>)

       })
     }, [navigation])

   



 

    return (
        <>
            <View className="absolute top-0 right-0 bottom-[200px] left-0 bg-[#f2f2f2]">
                <VerifiedPreview height="100%" width="100%" />
            </View>

            <SafeAreaView className="flex-1 ">
                <View className="flex-1 justify-end pb-[50px]">
                    <Text style={{color: Colors.textDark}} className="text-center text-[26px] font-semibold ">
                        Choose Rated Professionals
                    </Text>

                    <Text style={{color: Colors.textSecondary}} className="text-center text-[16px] mt-5 mx-10 mb-10">
                        Browse authentic customer ratings, real before and after work portfolios, transparent fixed pricing, and verified background credentials
                    </Text>

                    <View className="flex-row justify-around mt-[30px]">
                        <OnboardingDots currentIndex={1} />

                        <CustomIcon onPress={() => router.push("/get-started3")}>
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

export default GetStarted2
