import dotenv from "dotenv"

dotenv.config();


export const env = {
    // Server port
    PORT: Number(process.env.PORT),

    // DB 
    DB_HOST: process.env.DB_HOST,
    DB_PORT: Number(process.env.DB_PORT),
    DB_NAME: process.env.DB_NAME,
    DB_USER: process.env.DB_USER,
    DB_PASSWORD: process.env.DB_PASSWORD,

    // JWT SECRETE
    JWT_SECRET: process.env.JWT_SECRET,

    // REDIS URL
    REDIS_URL: process.env.REDIS_URL
}