
// import {jwt} from 'jsonwebtoken'
import  Jwt from 'jsonwebtoken'
import { userModel } from '../../DB/models/user.model.js'


export const Protect=async(req, res, next)=>{

    let Token=req.headers.authorization
    if (!Token) {
        return res.status(400).json({message:"error you must be loged in"})
    }

    const decoded= Jwt.verify(Token , "pharmacysys")
    console.log(decoded);
    

    const User= await userModel.findOne({email: decoded.email})

        req.user=User
    next()
}


