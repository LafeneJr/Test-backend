import jwt from "jsonwebtoken";
import { ENV } from "../config/env";

    export const signToken = (payload: object): string => {
    return jwt.sign(payload, ENV.JWT_SECRET, {
        expiresIn: ENV.JWT_EXPIRES_IN,
    });
    };

    export const verifyToken = (token: string) => {
        return jwt.verify(token, process.env.JWT_SECRET!);
    };