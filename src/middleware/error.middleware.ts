import { Request, Response , NextFunction } from "express"
import { AppError } from "../utils/AppErr"


export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.log("Error",err)

    if(err instanceof AppError) {
        res.status(err.statusCode).json({
            success: false,
            message: err.message
        });

        return;
    }

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    })
}