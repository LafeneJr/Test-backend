import { eq } from "drizzle-orm"
import { db } from "../db"
import { posts } from "../db/schema"
import { AppError } from "../utils/AppError"

export const createPost = async (req: any, res: any) => {
    const userId = req.user.id

    try {

        const [post] = await db
        .insert(posts)
        .values({
            ...req.body,
            authorId: userId,
        })
        .returning()
        
        res.status(201).json({
            success: true,
            data: post,
        })
    } catch (error: any) {
        if (error.code === "23505") { // postgress unique violation
            throw new AppError("You already created a post with this title", 400)
        }
        throw error
    }
}

export const getAllPosts = async (req: any, res: any) => {
    const allPosts = await db
    .select()
    .from(posts)
    .where(eq(posts.published, true))

    res.json({
        success: true,
        data: allPosts,
    })
}

export const getPostById = async (req: any, res: any) => {
  const postId = req.params.id

  const result = await db
    .select()
    .from(posts)
    .where(eq(posts.id, postId))

  if (!result.length) {
    throw new AppError("Post not found", 404)
  }

  const post = result[0]

  // If post is not published, block public access
  if (!post.published) {
    throw new AppError("Post not available", 403)
  }

  res.json({
    success: true,
    data: post,
  })
}

export const updatePost = async (req: any, res: any) => {
    const userId = req.user.id
    const role = req.user.role
    const postId = req.params.id

    const post = await db
    .select()
    .from(posts)
    .where(eq(posts.id, postId))

    if (!post.length) {
        throw new AppError("Post not foind", 404) // this format is a AppError format of returning a response
        //return res.status(404).json({ message: "Post not found" })  this is the normal express way of returnig a response
    }

    if (post[0].authorId !== userId && role !== "ADMIN") {
        throw new AppError("Not Authorized to edit this Post", 403)
    }

    const [updatedPost] = await db
    .update(posts)
    .set({
        ...req.body,
        updatedAt: new Date(),
    })
    .where(eq(posts.id, postId))
    .returning()

    res.json({
        success: true,
        data: updatePost,
    })
}

export const deletePost = async (req: any, res: any) => {
    const userId = req.user.id
    const role = req.user.role
    const postId = req.params.id

    const post = await db
    .select()
    .from(posts)
    .where(eq(posts.id, postId))

    if (!post.length) {
        throw new AppError("Post not found", 404)
    }

    if (post[0].authorId !== userId && role !== "ADMIN") {
        throw new AppError("Not Authorized to delete this post", 403)
    }

    await db .delete(posts).where(eq(posts.id, postId))

    res.json({
        success: true,
        message: "Post Deleted Successfully"
    })
}