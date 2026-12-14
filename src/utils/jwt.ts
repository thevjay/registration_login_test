import jwt from "jsonwebtoken"
import { env } from "../config/env"


export const generateToken = async(email: string) => {
    console.log(email)
    
    const token = jwt.sign({email},String(env.JWT_SECRET),{expiresIn: "1h"})
    console.log(token)
    return token
}