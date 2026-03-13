import { z } from "zod"

export const updateUserSchema = z.object({
    email: z.string().email().optional(),
    name: z.string().min(2).optional(),
    role: z.enum(["USER", "ADMIN"]).optional()
})