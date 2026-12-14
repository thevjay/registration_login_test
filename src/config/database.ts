// import { Pool } from "pg"
import { env } from "./env"

// export const pool = new Pool({
//     host: env.DB_HOST,
//     port: env.DB_PORT,
//     database: env.DB_NAME,
//     user: env.DB_USER,
//     password: env.DB_PASSWORD,
//     max: 10
// })

// export const connectDB = async() => {
//     try {
//         const result = await pool.query("SELECT NOW() as CURRENT_TIME")
//         console.log(result.rows[0])

//     }catch(err){
//         console.error(err)
//     }

// }

const { Sequelize, DataTypes } = require('sequelize');

export const sequelize = new Sequelize(env.DB_NAME, env.DB_USER, env.DB_PASSWORD, {
 host: env.DB_HOST,
 dialect: 'postgres',
 logging: false, // Disable SQL query logging
});

(async () => {
 try {
   await sequelize.authenticate();
   console.log('Connection established successfully.');
 } catch (error) {
   console.error('Unable to connect to the database:', error);
 }
})();