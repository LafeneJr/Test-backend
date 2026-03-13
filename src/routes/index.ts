import { Router } from "express";
import registerRoutes from "../routes/auth.routes"
import postRoutes from "../routes/post.routes"

const router = Router()

    router.use(registerRoutes)
    router.use(postRoutes)

export default router

