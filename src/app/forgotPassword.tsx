import { useRouter } from "expo-router"
import { Image, Text, TextInput, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { thisYear } from "../../utils/date"
import CustomButton from "./components/ui/CustomButton"
import CustomIcon from "./components/ui/CustomIcon"

const ForgotPassword = () => {

    const router = useRouter()

    const forgotPasswordHandler = () => {
        return
    }
    const logoHandler = () => {
        router.push("/")
    }


    return (
        <>
        <SafeAreaView className="px-5 py-8 flex-1" >
            <View className="flex-1">
                <View className=" flex items-center gap-5 mb-5">
                    <CustomIcon onPress={logoHandler}><Image style={{height: 50, width: 50}} source={require("@/assets/images/logo.png")}/></CustomIcon>
                    <Text className="text-2xl font-semibold">Forgot Password</Text>
                    <Text className="text-[16px] text-gray-500">Enter your rgistered email to receive password reset instructions</Text>
                </View>

                <TextInput
                className="text-16px border border-gray-300 py-5 px-3 mb-10"
                keyboardType="email-address" 
                placeholder="Enter your email address"
                placeholderTextColor="#9CA3AF"
                />
                <CustomButton
                buttonText="text-center"
                buttonContainer="p-[10px]"
                onPress={forgotPasswordHandler}>Send</CustomButton>   
          


            </View>
            <Text className="mt-16 text-center text-gray-500">
                ServiceHub © {thisYear()}
            </Text>
         
            

        </SafeAreaView>
          
        </>
    )
}

export default ForgotPassword