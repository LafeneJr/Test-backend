import express from "express"
import routes from "./routes/index"
import cookieParser from "cookie-parser"
import helmet from "helmet"
import { globalErrorHandler } from "./middleware/error.middleware"


const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(helmet())

app.use("/api/auth", routes)
app.use("/api/post", routes)

app.use(globalErrorHandler) // i did not really use this because i did not feal the need for it

export default app