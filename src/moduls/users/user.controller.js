

import { userModel } from "../../../DB/models/user.model.js"
import bycrypt from "bcrypt"
import jwt from "jsonwebtoken"


export const regester=async(req,res,next)=>{
    try {
        const {name,email,password}=req.body
        const user= await userModel.findOne({email})
        if (user) {
            return res.status(400).json({message:"user is already exist"})
        }
            const hashPassword=bycrypt.hashSync(password,+process.env.SECRET_NUM)
        const newuser= await userModel.create({name,email,password:hashPassword})
        
        return res.status(200).json({message:"added success" , newuser})
        
    } catch (error) {
        res.status(404).json({message:"error to rejester",error })
    }
}


export const login=async(req,res,next)=>{
    try {
        const {email ,password}=req.body
        const isUser= await userModel.findOne({email})
        if (!isUser) {
            return res.status(400).json({message:"invalid email or password"})
        }
        const isMatch= bycrypt.compareSync(password, isUser.password)
        if (!isMatch) {
            return res.status(400).json({message:"invalid email or password"})
        }
        const token= jwt.sign({email}, process.env.SECRET_KEY , {expiresIn:'1d'})
        
        res.status(200).json({message:"added success" , token})
        
    } catch (error) {
        res.status(500).json({message:"error to add",error })
    }
}


export const getUserbyId=async(req,res,next)=>{
    try {
        const {email}=req.user
        console.log(email);
        
        const currentUser= await userModel.findOne({email})
        console.log(currentUser);
        
        if (!currentUser) {
            return res.status(400).json({message:"invalid email or password"})
        }
        
        res.status(200).json({message:"get user success" , currentUser})
        
    } catch (error) {
        res.status(500).json({message:"error to add",error })
    }
}


export const UpdateMe=async(req,res,next)=>{
    try {
        const {id}=req.user
        console.log(id);
            if (req.body.password) {
        req.body.password = bycrypt.hashSync(req.body.password, +process.env.SECRET_NUM);
        }
            if (req.body.email) {
                const isExist=  await userModel.findOne({email:req.body.email})
                console.log(isExist);
                
                if (isExist) {
                    return res.status(400).json({message:"user is already exist"})
                }
        }
        
        const currentUser= await userModel.findByIdAndUpdate(id,req.body,{new:true})
        
        if (!currentUser) {
            return res.status(400).json({message:"invalid email or password"})
        }
        res.status(200).json({message:"get user success" , currentUser})
        
    } catch (error) {
        res.status(500).json({message:"error to add",error })
    }
}



