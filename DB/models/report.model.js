

import mongoose from "mongoose";


const reportSchema= mongoose.Schema({
    type: {
    type: String,
    enum: ["daily", "weekly", "monthly"],
    required: [true , "you must choose report type"]
    },
    totalSales:{
        type:Number,
        required:true,
    },
    totalPurchases: {
        type: Number,
        default: 0
    },
    from: {
        type: Date,
        required: [true, "must enter start date"]
    },
    to: {
        type: Date,
        required: [true, "must enter end date"]
    },
    totalProfit:{
        type:Number,
        required:true,
    },
    generatedBy: {
        type:mongoose.Schema.ObjectId ,
        ref: "user",
        required:true
    },
    generatedAt: {
        type:Date,
        default: Date.now()
    },

})



export const reportModel= mongoose.model("report" , reportSchema)
