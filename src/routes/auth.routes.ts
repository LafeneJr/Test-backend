import { Router } from "express";
import { register, login, getCurrentUser, updateUser, patchUser, deleteUser, logout } from "../controller/auth.controller";
//import { loginSchema, registerSchema } from "../schema/auth.schema"; i was using express validator for this schema but then i switch to zod
import { authorizeRoles, requireAuth } from "../middleware/auth.middleware";
import { loginLimiter, registerLimiter } from "../middleware/rateLimiter";
import { validate } from "../middleware/validate.middleware";
import { registerSchema, loginSchema } from "../validation/auth.schema"
import { updateUserSchema } from "../validation/user.schema";

const router = Router ()

router.post("/register", registerLimiter, validate(registerSchema), register)
router.post("/login", loginLimiter, validate(loginSchema), login)
router.post("/logout", requireAuth, logout)

router.get("/getUser", requireAuth, getCurrentUser)
router.get("/getUserById/:id", requireAuth, getCurrentUser)

router.put("/updateUser/:id", requireAuth, validate(updateUserSchema), updateUser)

router.patch("/editUser/:id", requireAuth, validate(updateUserSchema), patchUser)

router.delete("/deleteUser/:id", requireAuth, authorizeRoles("ADMIN"), deleteUser)

export default router