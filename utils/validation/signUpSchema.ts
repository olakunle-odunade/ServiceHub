import * as z from "zod"

export const signUpSchema = z.object({
    username :z.string()
    .trim()
    .min(3, "username must contain at least 3 characters")
    .max(20, "username cannot exceed 20 characters"),
    email : z.email("enter a valid email address"),
    password: z.string()
    .trim()
    .min(8, "password must contain atleast 8 characters")
    .regex(/[A-Z]/,"include at least one uppercase letter")
    .regex(/[0-9]/,"include at least one number"),
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: "Password do not match",
    path: ["confirmPassword"]
})

export type signUpFormDataType = z.infer<typeof signUpSchema>
