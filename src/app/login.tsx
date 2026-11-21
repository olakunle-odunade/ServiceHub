
import AppleIcon from "@/assets/images/apple-icon.svg";
import GoogleIcon from "@/assets/images/google-icon.svg";

import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";
import { logo } from "../../constants/images";
import { thisYear } from "../../utils/date";
import CustomButton from "./components/ui/buttons/customButton";
import CustomIcon from "./components/ui/buttons/customIcon";

export default function Login() {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [showPassword , setShowPassword] = useState<boolean>(false)

  const router = useRouter();


  const handleChange = (enteredText: string) => {
    setPassword(enteredText);
  };

  const googleLogin = () => {
    return;
  };

  const appleLogin = () => {
    return;
  };

  const forgotPassword = () => {
    router.push("/forgotPassword")
  };

  const logoHandler = () => {
    router.push("/");
  };

  const loginHandler = () => {
    return
  };

  const signupHandler = () => {
    router.push("/signup");
  };

  return (
    <SafeAreaView className="flex-1 bg-[#f2f2f2] px-5 py-8">
      <View className="flex-1 justify-center">

        {/* Logo and heading */}
        <View className="mb-12 items-center">
         <CustomIcon onPress={logoHandler}>
          <Image style={{ height: 50, width: 50 }} source={logo}/>
         </CustomIcon>
         
          <Text className="mt-3 text-2xl italic text-[#17221F]">
            Welcome Back
          </Text>
        </View>

        {/* Email input */}
        <TextInput
          className="mb-4 rounded-lg border border-gray-300 p-[10px] text-[#17221F]"
          keyboardType="email-address"
          placeholder="Email address"
          placeholderTextColor="#9CA3AF"
          value={email}
          onChangeText={setEmail}
          autoCorrect={false}
          autoCapitalize="none"
        />

        {/* Password input */}
        <View className="mb-4 relative justify-center">
          <TextInput
          className="rounded-lg border border-gray-300 p-[10px] pr-10 text-[#17221F]"
          placeholder="Password"
          placeholderTextColor="#9CA3AF"
          secureTextEntry={!showPassword}
          onChangeText={handleChange}
          value={password}
          autoCorrect={false}
          autoCapitalize="none"
        />
        <Pressable className="absolute right-3 justify-center"  onPress={() => setShowPassword(prev => !prev )}><Ionicons size={18} name={showPassword? "eye-off-outline" : "eye-outline"}/></Pressable>


        </View>
        
        {/* Login button */}
        <CustomButton
          buttonContainer="mb-3 p-[10px] rounded-lg bg-[#0F7660]"
          buttonText="text-center text-[16px] text-white"
          onPress={loginHandler}
        >
          Login
        </CustomButton>

        {/* Forgot password */}
        <CustomButton
          buttonContainer="mb-5 bg-transparent"
          buttonText="text-center text-[#0F7660]"
          onPress={forgotPassword}
        >
          Forgot Password?
        </CustomButton>

        {/* Google login */}
        <CustomIcon
          iconContainer="mb-3 rounded-lg border border-gray-300 bg-[#DDF3EA] p-[10px]"
        >
          <GoogleIcon height={20} width={20} />
          <Text className="text-[16px] text-black">
            Continue with Google
          </Text>
        </CustomIcon>

        {/* Apple login */}
        <CustomIcon
          iconContainer="mb-3 rounded-lg border border-gray-300 bg-[#DDF3EA] p-[10px]"
          onPress={appleLogin}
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
            onPress={signupHandler}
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
