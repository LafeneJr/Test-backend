import { Request, Response } from "express"
import { validationResult } from "express-validator"
import * as authService from "../service/auth.service"
import { users } from "../db/schema"
import { eq } from "drizzle-orm"
import { db } from "../db"

export const register = async (req: Request, res: Response) => {
    const errors = validationResult(req)
    
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }

    try {
        const user = await authService.registerUser(req.body)
        res.status(201).json({
            message: "User registered successfully",
            user,
        })
    } catch (error: any) {
        console.error("REGISTER ERROR:", error);
        res.status(500).json({
            message: error.message,            
        });
        }
    }

export const login = async (req: Request, res: Response) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array()})
    }

    try {
        const { token, user } = await authService.loginUser(req.body)

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 30 * 60 * 1000, // 30 minutes
        })

        res.json({
            message: "Login Successful",
            user
        })
    } catch (error: any) {
        res.status(401).json({ message: error.message})
    }
}

export const getCurrentUser = async (req: any, res: any) => {
    try {
        const userId = req.user.id

        const user = await db
        .select({id: users.id,
                 email: users.email,
                 name: users.name,
                 role: users.role,
                 createdAt: users.createdAt,
        })
        .from(users)
        .where(eq(users.id, userId))

        if  (!user.length) {
            return res.status(400).json({ message: "User not found"})
        }

        return res.json(user[0])
    } catch (error) {
        res.status(500).json({ message: "Something went wrong" })
    }
}

export const updateUser = async (req: any, res: any) => {

    try {
        const userId = req.params.id
        const currentUser = req.user

        // Only allow self update or admin (the admin is really not important yet)
        if (currentUser.id !== userId && currentUser.role !== "Admin") {
            return res.status(403).json({ message: "Forbidden"})
        }

        const { email, name, role } = req.body

        const updatedUser = await db
        .update(users)
        .set({email, name, role, updatedAt: new Date(),            
        })
        .where(eq(users.id, userId))
        .returning()

        if (!updatedUser.length) {
            return res.status(404).json({ message: "User not found" })
        }

        return res.json(updatedUser[0])

    } catch (error) {
        return res.status(500).json({ message: "Server error"})
    }
}

export const patchUser = async (req: any, res:any) => {
    try {
        const userId = req.params.id
        const currentUser = req.user

        if (currentUser.id !== userId && currentUser.role !== "ADMIN") {
            return res.status(403).json({ message: "Forbidden"})
        }

        const updatedUser = await db
        .update(users)
        .set({...req.body, updatedAt: new Date(),})
        .where(eq(users.id, userId))
        .returning()

        if (!updateUser.length) {
            return res.status(404).json({ message: "User not found"})
        }

        return res.json(updatedUser[0])
    } catch (error) {
        return res.status(500).json({ message: "Server error"})
    }
}

export const deleteUser = async (req: any, res: any) => {
    try {
        const userId = req.params.id

        // Only an ADMIN can delete
        if (req.user.role !== "ADMIN") {
            return res.status(403).json({ message: "Forbidden Admin Only"})        
        }

        const deleteUser = await db
        .delete(users)
        .where(eq(users.id, userId))
        .returning()

        if (!deleteUser.length) {
            return res.status(404).json({ message: "User not found" })            
        }

        return res.json({ message: "User Deleted Successfully" })

    } catch (error) {
        return res.status(500).json({ message: "Server Error"})
    }
}



export const logout = async (req: any, res: any) => {
    try {
        res.cookie("token", "", {
            httpOnly: true,
            expires: new Date(0), // immediately expires
        })

        return res.json({ message: "Logged out Successfully" })
        
    } catch (error) {
        return res.status(500).json({ message: "Server Error" })
    }
}