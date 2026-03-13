import dotenv from "dotenv"
dotenv.config()
import jwt from "jsonwebtoken";

export const ENV = {
    PORT: process.env.PORT!,
    DATABASE_URL: process.env.DATABASE_URL!,
    JWT_SECRET: process.env.JWT_SECRET as string,
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
}