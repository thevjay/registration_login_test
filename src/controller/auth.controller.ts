import { Request, Response, NextFunction } from "express"
import {createUserSvc,login } from "../service/auth.service"

export const CreateUserHandler = async(
    req: Request,
    res: Response,
    Next: NextFunction
) => {  

    try {
        const { firstName,lastName,email,password } = req.body
        const data = await createUserSvc(firstName,lastName,email,password);
    
        return res.status(201).json({
            success: true,
            message: "Successfully registed",
            data: data
        })
    }catch(err){
        // console.log(err)
        res.status(500).json({
            success: false,
            message: "Internal Server error",
            error: err
        })
    }
}

export const LoginHandler = async (
    req: Request,
    res: Response,
    Next: NextFunction
) => {

    const { email, password } = req.body

    try {
        const data = await login(email,password)

        return res.status(200).json({
                success: true,
                message: "Login Successfully",
                data: data
        })
    } catch(err){
        // console.log(err)
        res.status(500).json({
            success: false,
            message: "Internal Server error",
            error: err
        })
    }
}