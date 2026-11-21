import { type Control, Controller, type FieldPath } from "react-hook-form"
import { Text, TextInput, View } from "react-native"
import { type signUpFormDataType } from "../../../../../utils/validation/signUpSchema"



type formInputProps = {
    control: Control<signUpFormDataType>
    name:FieldPath<signUpFormDataType>
    placeholder: string,
    keyboardType?: "default" | "email-address"
}

const FormInput = ({control, name, placeholder, keyboardType="default"} : formInputProps) => {
    return (
        <Controller
        control={control}
        name={name}
        render={({field: {onChange, onBlur, value }, fieldState}) => (
            <View>
                <TextInput
                 className="rounded-lg border border-gray-300 p-[10px] text-[#17221F]"
                onChangeText={onChange}
                value={value}
                onBlur={onBlur}
                placeholder={placeholder}
                keyboardType={keyboardType}
                 placeholderTextColor="#9CA3AF"
                  autoCapitalize="none"
                  autoCorrect={false}
                 />
                 {fieldState.error && (
                  <Text className="mt-1 text-sm text-red-500">
                      {fieldState.error.message}
                    </Text>
                )}
            </View>
             
        )}

        />
    )
}


export default FormInput