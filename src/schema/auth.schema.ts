import { body } from "express-validator";

export const registerSchema = [
    body("email").isEmail().withMessage("invalid email"),
    body("password").isLength({ min: 6}).withMessage("Password must be at least 6 characters"),
    body("name").optional().isString(),
]

export const loginSchema = [
    body("email").isEmail(),
    body("password").notEmpty(),
]