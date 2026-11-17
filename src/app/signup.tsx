
import AppleIcon from "@/assets/images/apple-icon.svg";
import GoogleIcon from "@/assets/images/google-icon.svg";

import { useRouter } from "expo-router";
import { Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { thisYear } from "../../utils/date";
import CustomButton from "./components/ui/CustomButton";
import CustomIcon from "./components/ui/CustomIcon";
import Logo from "./components/ui/Logo";

const Signup = () => {
  const router = useRouter();

  const logoHandler = () => {
    router.push("/");
  };

  const signUpHandler = () => {
    return;
  };

  const loginHandler = () => {
    router.push("/login");
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F8FAF9] px-5 py-8">
      <View className="flex-1 justify-center">

        {/* Logo and heading */}
        <View className="mb-10 items-center">
          <Logo
            style={{ height: 50, width: 50 }}
            onPress={logoHandler}
          />

          <Text className="mt-3 text-2xl italic text-[#17221F]">
            Create Account
          </Text>
        </View>

        {/* Signup form */}
        <View className="gap-4">
          <TextInput
            className="rounded-lg border border-gray-300 p-[10px] text-[#17221F]"
            placeholder="Username"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="none"
          />

          <TextInput
            className="rounded-lg border border-gray-300 p-[10px] text-[#17221F]"
            placeholder="Email"
            placeholderTextColor="#9CA3AF"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <TextInput
            className="rounded-lg border border-gray-300 p-[10px] text-[#17221F]"
            placeholder="Password"
            placeholderTextColor="#9CA3AF"
            secureTextEntry
          />

          <TextInput
            className="rounded-lg border border-gray-300 p-[10px] text-[#17221F]"
            placeholder="Confirm Password"
            placeholderTextColor="#9CA3AF"
            secureTextEntry
          />
        </View>

        {/* Signup button */}
        <CustomButton
          buttonContainer="mt-5 mb-3 rounded-lg bg-[#0F7660]"
          buttonText="text-center font-semibold text-white"
          onPress={signUpHandler}
        >
          Sign Up
        </CustomButton>

        {/* Social signup */}
        <View className="mt-3 gap-3">
          <CustomIcon
            iconContainer="flex-row items-center justify-center rounded-lg border border-gray-300 bg-[#E6F4EF] p-[10px]"
          >
            <GoogleIcon height={20} width={20} />

            <Text className="ml-2 text-[#17221F]">
              Continue with Google
            </Text>
          </CustomIcon>

          <CustomIcon
            iconContainer="flex-row items-center justify-center rounded-lg border border-gray-300 bg-[#E6F4EF] p-[10px]"
          >
            <AppleIcon height={20} width={20} />

            <Text className="ml-2 text-[#17221F]">
              Continue with Apple
            </Text>
          </CustomIcon>
        </View>

        {/* Login navigation */}
        <View className="mt-6 flex-row items-center justify-center">
          <Text className="text-[#17221F]">
            Already have an account?
          </Text>

          <CustomButton
            buttonContainer="bg-transparent p-2"
            buttonText="font-semibold text-[#0F7660]"
            onPress={loginHandler}
          >
            Login
          </CustomButton>
        </View>

        {/* Footer */}
        <Text className="mt-12 text-center text-gray-500">
          ServiceHub © {thisYear()}
        </Text>

      </View>
    </SafeAreaView>
  );
};

export default Signup;
