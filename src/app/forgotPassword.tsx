import { useRouter } from "expo-router"
import { Image, Text, TextInput, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import Colors from "../../constants/colors"
import { thisYear } from "../../utils/date"
import CustomButton from "./components/ui/buttons/customButton"
import CustomIcon from "./components/ui/buttons/customIcon"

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
                    <Text style={{color: Colors.textDark}} className="text-2xl font-semibold">Forgot Password</Text>
                    <Text style={{color: Colors.textSecondary}} className="text-[16px] ">Enter your rgistered email to receive password reset instructions</Text>
                </View>

                <TextInput
                className="text-16px border border-gray-300 py-3 px-3 mb-10 rounded-lg"
                keyboardType="email-address" 
                placeholder="name@example.com"
                placeholderTextColor={Colors.textSecondary}
                />
                <CustomButton
                buttonText="text-center"
                buttonContainer="p-[10px]"
                onPress={forgotPasswordHandler}>Send</CustomButton>   
          


            </View>
            <Text style={{color: Colors.textSecondary}} className="mt-16 text-center ">
                ServiceHub © {thisYear()}
            </Text>
         
            

        </SafeAreaView>
          
        </>
    )
}

export default ForgotPassword