import mongoose from "mongoose";



const MedicineSchema= mongoose.Schema({
    name:{
        type:String,
        required:[true , "you must write medicine name"]
    },
    category:{
        type:String,
        required:[true , "you must write medicine category"]
    },
    description:{
        type:String
    },
    price:{
        type:Number,
        // min:0,
        required:true
    }
})



export const medicineModel= mongoose.model("medicine" , MedicineSchema)
