import { z } from "zod"

export const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6, "Password must be at least 6 characters"),
    name: z.string().min(2).optional()
})

export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
})