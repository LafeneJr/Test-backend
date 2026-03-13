import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import { ENV } from "../config/env"

interface JwtPayload {
    id: string
    role: string
}

declare global {
    namespace Express {
        interface Request {
            user?: JwtPayload
        }
    }
}

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies?.token

        if (!token) {
            return res.status(401).json({ message: "Unauthoriazed" })
        }

        const decoded = jwt.verify(token, ENV.JWT_SECRET) as JwtPayload

        req.user = decoded
        next()

    } catch (error) {
        return res.status(403).json({ message: "Invalid or expired token"})
    }
}

export const authorizeRoles = (...allowedRoles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized"})
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: "Forbidden"})
        }

        next()
    }
}