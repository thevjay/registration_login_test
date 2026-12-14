import { Request, Response,Router } from "express"
import { CreateUserHandler,LoginHandler} from "../controller/auth.controller"
import { getUserEmail } from "../repositories/auth.repo"
import { authenticate } from "../middleware/auth.middleware"

const router = Router()


router.post("/register",CreateUserHandler)
router.post("/login",LoginHandler)

router.get("/me",authenticate,async(
    req: Request,
    res: Response
)=> {
    const email = req.email
    try {
        const result = await getUserEmail(String(email))
        
        return res.status(200).json({
                success: true,
                message: "User Details fetched Successfully",
                data: result
        })

    }catch(err){
      console.log(err)
        res.status(500).json({
            success: false,
            message: "Internal Server error",
            error: err
        })  
    }
})



export default router;