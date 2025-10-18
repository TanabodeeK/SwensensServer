import z from 'zod'
import { validate } from '../middlewares/validate.middleware'

const registerSchema = z.object({
   firstName: z.string().min(1, "กรุณากรอกชื่อ"),
  lastName: z.string().min(1, "กรุณากรอกนามสกุล"),
  email: z.email("อีเมลไม่ถูกต้อง"),
  phone: z.string().trim().regex(/^(0\d{9}|\+66\d{9})$/, "เบอร์โทรไม่ถูกต้อง"),
  password: z.string().regex(/^[a-zA-Z0-9]{6,}$/, "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร (a-z, A-Z, 0-9)"),
  confirmPassword: z.string().regex(/^[a-zA-Z0-9]{6,}$/, "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร (a-z, A-Z, 0-9)"),
})
.refine(data => data.password ===  data.confirmPassword)
.transform(({confirmPassword,...reset}) => reset)

export type RegiserValidator = z.infer<typeof registerSchema>
export const validateRegister = validate(registerSchema)

const loginSchema = z.object({
  email : z.email(),
  passsword : z.string()
})

export type LoginValidator = z.infer<typeof loginSchema>
export const validateLogin = validate(loginSchema)