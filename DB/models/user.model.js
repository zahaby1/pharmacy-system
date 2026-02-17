import mongoose from "mongoose";
// import validator from "validator"
const userSchema=mongoose.Schema({
    name:{
        type:String,
        required:[true, "please enter your name"]
    },
    email:{
        type:String,
        unique:true ,
        required:[true , " please write your email"],
        // validate:[validator.isEmail, "write valid email"],
        lowerCase:true
    },
    password:{
        type:String,
        required:[true, "please enter your strong password"],
        minLength:8
    },
    role:{
        type:String,
        enum:["admin","pharmaciest","cashier"],
        default:"pharmaciest"
    },
    phone:{
        type:String
    },
    address:{
        type:String
    },
    salary:{
        type:Number,
        min:0
    },
    createdAt:{
        type:Date,
        default:Date.now()
    },
    updatedAt:{
        type:Date
    }
})



export const userModel=mongoose.model('user',userSchema)