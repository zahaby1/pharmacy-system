

import mongoose from "mongoose";

const saleSchema= mongoose.Schema({
    soldBy:{
        type:mongoose.Schema.ObjectId,
        ref:"user",
        required:true
    },
    customerName:{
        type: String,
        required: true,
        trim: true
    },
    medicines:{
        type:[{
                medicine:{
                    type:mongoose.Schema.ObjectId,
                    ref:"medicine",
                    required:true
                },
                quantity:{
                    type:Number,
                    required:true,
                    min:1
                },
                unitPrice:{
                    type:Number,
                    required:true,
                    min:0
                }
            }],
            validate: {
                validator: function (medicines) {
                    const ids = medicines.map(m => m.medicine.toString());
                    return ids.length === new Set(ids).size;
                },
                message: "Duplicate medicine in same sales is not allowed"
                }
        },
    createdAt:{
        type:Date,
        default:Date.now()
    }
})



export const saleModel= mongoose.model("sale" , saleSchema)


