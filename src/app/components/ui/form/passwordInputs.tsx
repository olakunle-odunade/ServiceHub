import { Ionicons } from "@expo/vector-icons"
import { useState } from "react"
import { type Control, Controller, FieldPath, type FieldValues } from "react-hook-form"
import { Pressable, Text, TextInput, View } from "react-native"

type passwordInputProps<T extends FieldValues> = {
    control: Control<T>,
    name: FieldPath<T>,
    placeholder: string
}
 const PasswordInput = <T extends FieldValues>({name,control, placeholder} : passwordInputProps<T>) => {
    
    const [showPassword, setShowPassword] = useState<boolean>(false)

    return(
        <Controller
            control={control}
            name={name}
            render={({field : {onBlur, onChange, value}, fieldState: {error}}) => (
                <>
                    <View className="justify-center">
                        <TextInput 
                            className="rounded-lg border border-gray-300 p-[10px] pr-10 text-[#17221F]"
                            value={value}
                            onChangeText={onChange}
                            placeholder={placeholder}
                            placeholderTextColor="#9CA3AF" 
                            onBlur={onBlur}
                            secureTextEntry={!showPassword}
                        />
                        <Pressable className="absolute right-3" onPress={() => setShowPassword(prev => !prev)}><Ionicons size={18} name={showPassword  ? "eye-off-outline" : "eye-outline"}/></Pressable>
                    
                    </View>  
                    {error && (
                        <Text className="mt-1 text-sm text-red-500">
                            {error.message}
                        </Text>
                    )}
                </>

            )}
        />
    )

}

export default PasswordInput