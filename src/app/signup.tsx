
import AppleIcon from "@/assets/images/apple-icon.svg";
import GoogleIcon from "@/assets/images/google-icon.svg";
import { zodResolver } from "@hookform/resolvers/zod";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useForm } from "react-hook-form";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { logo } from "../../constants/images";
import { thisYear } from "../../utils/date";
import { signUpSchema, type signUpFormDataType } from "../../utils/validation/signUpSchema";
import CustomButton from "./components/ui/buttons/customButton";
import CustomIcon from "./components/ui/buttons/customIcon";
import FormInput from "./components/ui/form/formInput";
import PasswordInput from "./components/ui/form/passwordInputs";

const Signup = () => {
  const router = useRouter();

  const {control, handleSubmit, formState: {errors}} = useForm<signUpFormDataType>({
    resolver: zodResolver(signUpSchema),
     defaultValues: {
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  }
  })

   const signUpHandler = (data: signUpFormDataType) => {
      console.log(data)
  };


  const logoHandler = () => {
    router.push("/");
  };


  const loginHandler = () => {
    router.push("/login");
  };

  return (
    <SafeAreaView className="flex-1 px-5 py-8">
      <View className="flex-1 justify-center">

        {/* Logo and heading */}

        <View className="mb-10 items-center">
          <CustomIcon onPress={logoHandler}>
            <Image style={{ height: 50, width: 50 }} source={logo}/>
          </CustomIcon>

          <Text className="mt-3 text-2xl italic text-[#17221F]">
            Create Account
          </Text>
        </View>

        {/* Signup form */}
        
        <View className="gap-4">

          {/* username input controller */}
          <FormInput 
            name="username"
            control={control}
            placeholder="Username"
          />


          {/* email input conroller */}

          <FormInput 
            name="email"
            control={control}
            placeholder="Email"
            keyboardType="email-address"

          />
    
          {/* password input controller */}

          <PasswordInput 
          name="password"
          placeholder="Password"
          control={control}
          />

          {/* confirmPassword input controller */}
            <PasswordInput 
          name="confirmPassword"
          placeholder="Confirm Password"
          control={control}
          />

      
        {/* Signup button */}

        <CustomButton
          buttonContainer="mt-1 p-[10px] mb-3 rounded-lg bg-[#0F7660]"
          buttonText="text-center text-[16px] text-white"
          onPress={handleSubmit(signUpHandler)}
        >
          Sign Up
        </CustomButton>

        {/* Signup Alternatives */}
        
        <View className="mt-3 gap-3">

          {/* Google SignUp */}

          <CustomIcon
            iconContainer="rounded-lg border border-gray-300 bg-[#DDF3EA] p-[10px]"
          >
            <GoogleIcon height={20} width={20} />

            <Text className="text-[16px] text-black">
              Continue with Google
            </Text>
          </CustomIcon>


            {/* Apple signup */}

          <CustomIcon
            iconContainer="rounded-lg border border-gray-300 bg-[#DDF3EA] p-[10px]"
          >
            <AppleIcon height={20} width={20} />

            <Text className="text-[16px] text-black">
              Continue with Apple
            </Text>
          </CustomIcon>
        </View>

        {/* Login navigation */}
        <View className="mt-6 flex-row items-center justify-center">
          <Text className="text-black">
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
      </View>
    </SafeAreaView>
  );
};

export default Signup;
