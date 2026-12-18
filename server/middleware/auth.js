import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

export async function requireAuth(req, res,next){
    try{
        const token = req.cookies?.token;
        if(!token){
            return res.status(401).json({error: "Authentication required"});


        }
        const decoded = jwt.verify(token, process,env,JWT_SECRET)
        const usr = await User.findById(decode.userId).select("-passwordHash").lean()

        if(!user){
            return res.status(401).json({error: "User not found"});
        }
        req.user = user;
        next();


    }catch{
        return res.status(401).json({error: "Invaild or expired"});

    }

}