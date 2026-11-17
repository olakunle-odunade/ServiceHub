
import AppleIcon from "@/assets/images/apple-icon.svg";
import GoogleIcon from "@/assets/images/google-icon.svg";

import { useRouter } from "expo-router";
import { useState } from "react";
import { Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { thisYear } from "../../utils/date";
import CustomButton from "./components/ui/CustomButton";
import CustomIcon from "./components/ui/CustomIcon";
import Logo from "./components/ui/Logo";

export default function Login() {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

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
    return;
  };

  const logoHandler = () => {
    router.push("/");
  };

  const loginHandler = () => {
    router.push("/login");
  };

  const signupHandler = () => {
    router.push("/signup");
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F8FAF9] px-5 py-8">
      <View className="flex-1 justify-center">

        {/* Logo and heading */}
        <View className="mb-12 items-center">
          <Logo
            onPress={logoHandler}
            style={{ height: 50, width: 50 }}
          />

          <Text className="mt-3 text-2xl italic text-[#17221F]">
            Welcome Back
          </Text>
        </View>

        {/* Email input */}
        <TextInput
          className="mb-4 rounded-lg border border-gray-300 p-[10px] text-[#17221F]"
          keyboardType="email-address"
          placeholder="Email address"
          value={email}
          onChangeText={setEmail}
          autoCorrect={false}
          autoCapitalize="none"
        />

        {/* Password input */}
        <TextInput
          className="mb-4 rounded-lg border border-gray-300 p-[10px] text-[#17221F]"
          placeholder="Password"
          secureTextEntry
          onChangeText={handleChange}
          value={password}
          autoCorrect={false}
          autoCapitalize="none"
        />

        {/* Login button */}
        <CustomButton
          buttonContainer="mb-3 rounded-lg bg-[#0F7660]"
          buttonText="text-center font-semibold text-white"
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
          iconContainer="mb-3 flex-row items-center justify-center rounded-lg border border-gray-300 bg-[#E6F4EF] p-[10px]"
        >
          <GoogleIcon height={20} width={20} />
          <Text className="ml-2 text-[#17221F]">
            Continue with Google
          </Text>
        </CustomIcon>

        {/* Apple login */}
        <CustomIcon
          iconContainer="mb-3 flex-row items-center justify-center rounded-lg border border-gray-300 bg-[#E6F4EF] p-[10px]"
        >
          <AppleIcon height={20} width={20} />
          <Text className="ml-2 text-[#17221F]">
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
