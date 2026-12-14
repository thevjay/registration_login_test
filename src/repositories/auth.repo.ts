import User from "../models/users.model"


export const createUserRepo = async(
    firstName: string,
    lastName: string,
    email: string,
    password: string,
) => {
    const newUser = await User.create({
        firstName,
        lastName,
        email,
        password
    })

    return newUser
}

// Get User email
export const getUserEmail = async(email: string) => {
    const result = await User.findOne({ where: { email: email }})
    return result 
}
