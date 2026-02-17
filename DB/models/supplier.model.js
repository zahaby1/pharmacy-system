
import mongoose from "mongoose";



const suplierSchema= mongoose.Schema({
    name:{
        type:String,
    },
    contactInfo:{
        type:String,
    },
    email:{
        type:String,
        unique:true
    },
    address:{
        type:String,
    },
    phone:{
        type:String,
        unique:true
    },
    medicines:{
        type:mongoose.Schema.ObjectId,
        ref:"medicine"
    }
})



export const suplierModel= mongoose.model("suplier" , suplierSchema)
