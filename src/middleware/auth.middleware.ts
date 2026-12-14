import { Request, Response, NextFunction } from "express";

import jwt from "jsonwebtoken";
import { env } from "../config/env";

interface JwtPayload {
    email: string;
}

export const authenticate = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {

        // Get authorization header
        const authHeader = req.headers.authorization;

        if(!authHeader?.startsWith("Bearer ")) {
            res.status(401).json({
                success: false,
                message: "Access token required"
            });
            return;
        }

        // Extract token
        const token = authHeader?.split(" ")[1];
        
        // Verify token
        const decoded = jwt.verify(token as string,env.JWT_SECRET as string) as JwtPayload;

        console.log(decoded)

        // Store user ID for downstream handlers
        req.email = decoded.email;

        next()

    }catch(err){

        res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        })
    }
}