import { Request, Response, NextFunction } from "express"
import { AppError } from "../utils/AppError"

export const globalErrorHandler = ( err: any, req: Request, res: Response, next: NextFunction ) => {
  // If it's our custom error
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    })
  }

  // Unknown error
  console.error(err)

  return res.status(500).json({
    success: false,
    message: "Internal Server Error",
  })
}
