import * as z from "zod"


const LoginSchama = z.object({
    identifier: z.string().trim().min(1, "username or email is required"),
    password: z.string().min(1, "password is required")
})

export default LoginSchama

export type loginFormDataType = z.infer<typeof LoginSchama>
