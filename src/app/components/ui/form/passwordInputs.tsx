import { Ionicons } from "@expo/vector-icons"
import { useState } from "react"
import { Controller, type Control } from "react-hook-form"
import { Pressable, Text, TextInput, View } from "react-native"
import { type signUpFormDataType } from "../../../../../utils/validation/signUpSchema"

type passwordInputProps = {
    name: "password" | "confirmPassword"
    control: Control<signUpFormDataType>,
    placeHolder: string,
}
 const PasswordInput = ({name,control, placeHolder} : passwordInputProps) => {
    const [showPassword, setShowPassword] = useState<boolean>(false)

    return(
    <Controller
        control={control}
        name={name}
        render={({field : {onBlur, onChange, value}, fieldState: {error}}) => (
            <View>
                <TextInput 
                    className="rounded-lg border border-gray-300 p-[10px] pr-10 text-[#17221F]"
                    value={value}
                    onChangeText={onChange}
                    placeholder={placeHolder}
                    placeholderTextColor="#9CA3AF" 
                    onBlur={onBlur}
                />
                 <Pressable className="absolute right-3" onPress={() => setShowPassword(prev => !prev)}><Ionicons size={18} name={showPassword  ? "eye-off-outline" : "eye-outline"}/></Pressable>
                
                {error && (
                    <Text className="mt-1 text-sm text-red-500">
                        {error.message}
                    </Text>
                )}
            </View>
        )}
    />)

}

export default PasswordInput