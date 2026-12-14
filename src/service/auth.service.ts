import bcrypt from "bcryptjs"
import {createUserRepo,getUserEmail } from "../repositories/auth.repo"
import { generateToken } from "../utils/jwt";
import { AppError } from "../utils/AppErr";


export const createUserSvc = async(
    firstName: string,
    lastName: string,
    email: string,
    password: string
) => {

    // check exsiting email
    const existingUser = await getUserEmail(email);
    if(existingUser) {
        throw new AppError(404,"User already existing")
    }

    // hashed the password 
    const HashedPassword = await bcrypt.hash(password,10)

    // store the data
    const result = await createUserRepo(firstName,lastName,email,HashedPassword)

    return result
}

export const login = async(
    email: string,
    password: string
) => {

    // check the user existing are or not
    const existingUser = await getUserEmail(email);
    if(!existingUser) {
        throw new AppError(404,"User not registered")
    }

    // compare the password
    const passwordComp = await bcrypt.compare(password,existingUser.password)
    if(!passwordComp){
        throw new AppError(401,"Password Does not match")
    }

    // generate the JWT token 
    const token = await generateToken(email)

    // Return details
    return {
        user :{
            email: existingUser.email
        },
        token
    }

}