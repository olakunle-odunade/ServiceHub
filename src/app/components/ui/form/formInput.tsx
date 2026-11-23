import { type Control, Controller, type FieldPath, type FieldValues } from "react-hook-form"
import { Text, TextInput, View } from "react-native"



type formInputProps<T extends FieldValues> = {
    control: Control<T>
    name:FieldPath<T>
    placeholder: string,
    keyboardType?: "default" | "email-address"
}

const FormInput = <T extends FieldValues>({control, name, placeholder, keyboardType="default"} : formInputProps<T>) => {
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



// const FormInput = <T extends FieldValues>({
//   control,
//   name,
//   placeholder,
//   keyboardType = "default",
// }: FormInputProps<T>) => {
//   return (
//     <Controller
//       control={control}
//       name={name}
//       render={({ field: { onChange, onBlur, value }, fieldState }) => (
//         <View>
//           <TextInput
//             className="rounded-lg border border-gray-300 p-[10px] text-[#17221F]"
//             onChangeText={onChange}
//             value={value}
//             onBlur={onBlur}
//             placeholder={placeholder}
//             keyboardType={keyboardType}
//             placeholderTextColor="#9CA3AF"
//             autoCapitalize="none"
//             autoCorrect={false}
//           />

//           {fieldState.error && (
//             <Text className="mt-1 text-sm text-red-500">
//               {fieldState.error.message}
//             </Text>
//           )}
//         </View>
//       )}
//     />
//   );
// };

// export default FormInput;