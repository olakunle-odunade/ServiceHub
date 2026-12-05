
import AppleIcon from "@/assets/images/apple-icon.svg";
import GoogleIcon from "@/assets/images/google-icon.svg";

import { Image } from "expo-image";
import { useNavigation, useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLayoutEffect } from "react";
import { useForm } from "react-hook-form";
import Colors from "../../constants/colors";
import { logo } from "../../constants/images";
import { thisYear } from "../../utils/date";
import LoginSchama, { loginFormDataType } from "../../utils/validation/loginSchema";
import CustomButton from "./components/ui/buttons/customButton";
import CustomIcon from "./components/ui/buttons/customIcon";
import FormInput from "./components/ui/form/formInput";
import PasswordInput from "./components/ui/form/passwordInputs";


export default function Login() {


  const router = useRouter();
  const navigation = useNavigation()

  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => <Pressable onPress={() => router.push("/")}><Ionicons name="arrow-back" size={28} color={Colors.primaryDark}/></Pressable>
    })
  })

  const {control,handleSubmit, formState: {errors}} = useForm<loginFormDataType>({
    resolver: zodResolver(LoginSchama),
    defaultValues: {identifier: "", password: "" }
  })


  const loginHandler = () => {
    return
  };

  return (
    <SafeAreaView className="flex-1 bg-[#f2f2f2] px-5 py-8">
      <View className="flex-1 justify-center">

        {/* Logo and heading */}
        <View className="mb-12 items-center">
         <CustomIcon onPress={() => router.push("/")}>
          <Image style={{ height: 50, width: 50 }} source={logo}/>
         </CustomIcon>
         
          <Text className="mt-3 text-2xl italic text-[#17221F]">
            Welcome Back
          </Text>
        </View>

        {/* Email input */}
        <View className="mb-4 relative justify-center">
          <FormInput 
          control={control}
          name="identifier"
          placeholder="Username or Email"
          />
        </View>
      
        {/* Password input */}
        <View className="mb-4 relative justify-center">
         <PasswordInput 
          control={control}
          name="password"
          placeholder="Password"
        />

        </View>
        
        {/* Login button */}
        <CustomButton
          buttonContainer="mb-3 p-[10px] rounded-lg bg-[#0F7660]"
          buttonText="text-center text-[16px] text-white"
          onPress={handleSubmit(loginHandler)}
        >
          Login
        </CustomButton>

        {/* Forgot password */}
        <CustomButton
          buttonContainer="mb-5 bg-transparent"
          buttonText="text-center text-[#0F7660]"
          onPress={() => router.push("/forgotPassword")}
        >
          Forgot Password?
        </CustomButton>

        {/* Google login */}
        <CustomIcon
          iconContainer="mb-3 rounded-lg border border-gray-300 bg-[#DDF3EA] p-[10px]"
          onPress={() => {}}
        >
          <GoogleIcon height={20} width={20} />
          <Text className="text-[16px] text-black">
            Continue with Google
          </Text>
        </CustomIcon>

        {/* Apple login */}
        <CustomIcon
          iconContainer="mb-3 rounded-lg border border-gray-300 bg-[#DDF3EA] p-[10px]"
          onPress={() => {}}
        >
          <AppleIcon height={20} width={20} />
          <Text className="text-[16px] text-black">
            Continue with Apple
          </Text>
        </CustomIcon>

        {/* Signup */}
        <View className="mt-5 flex-row items-center justify-center">
          <Text className="text-[#17221F]">
            Don't have an account?
          </Text>

          <CustomButton
            buttonContainer="bg-transparent p-2"
            buttonText="text-[#0F7660] font-semibold"
            onPress={() => router.push("/signup")}
          >
            Sign Up
          </CustomButton>
        </View>

        {/* Footer */}
        <Text className="mt-16 text-center text-gray-500">
          ServiceHub © {thisYear()}
        </Text>

      </View>
    </SafeAreaView>
  );
}
