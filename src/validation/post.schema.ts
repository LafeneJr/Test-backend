import z from "zod";

export const createPostSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    content: z.string().min(10, "Content must be at least 10 characters"),
})

export const updatePostSchema = z.object({
    title: z.string().min(3).optional(),
    content: z.string().min(10).optional(),
    published: z.boolean().optional(),
})