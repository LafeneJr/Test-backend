import express from "express"
import { createPost, deletePost, getAllPosts, getPostById, updatePost } from "../controller/post.controller"
import { authorizeRoles, requireAuth } from "../middleware/auth.middleware"
import { validate } from "../middleware/validate.middleware"
import { createPostSchema, updatePostSchema } from "../validation/post.schema"

const router = express.Router()

router.get("/allPosts", requireAuth, getAllPosts)
router.get("/getPostById/:id", requireAuth, getPostById)

router.post("/createPost", requireAuth, validate(createPostSchema), createPost)

router.put("/updatePost/:id", requireAuth, validate(updatePostSchema), updatePost)

router.delete("/delete/:id", requireAuth, authorizeRoles("ADMIN"), deletePost)

export default router