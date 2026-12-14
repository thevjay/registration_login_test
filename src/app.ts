import { Request, Response, NextFunction } from "express"
import express from "express"

import authRoutes from "./routes/auth.route"
import { errorHandler } from "./middleware/error.middleware"
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
    windowMs: 1 * 60 * 1000,  // 2 minutes
    max: 2,  // Limit each IP to 10 requests per `window`,
    message: { error: 'Too many requests, please try again later.' },
    handler: (req, res, next, options) =>
		res.status(options.statusCode).send(options.message),
})

const app = express()

app.use(limiter);
// Middleware
app.use(express.json())

app.get("/health",(
    req: Request,
    res: Response,
    next: NextFunction
)=>{
    res.status(200).json({
        success: true,
        message: "HEALTH API"
    })
})

app.use("/api/users", authRoutes)

// Unknow routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
})

// Global error handler - must be last
app.use(errorHandler)



export default app