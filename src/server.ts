import  app  from "./app"
import { env } from "./config/env"
import User from "./models/users.model"



const serverStart = async() => {
    try {
        // DB connection
        await User.sync({ force: false })

        app.listen(env.PORT,()=>{
            console.log(`Server running on ${env.PORT}`)
        })

    } catch (err){
        console.error(err)
    }
}

serverStart()