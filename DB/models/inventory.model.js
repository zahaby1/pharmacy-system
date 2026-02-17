

import mongoose from "mongoose";


const inventorySchema = new mongoose.Schema({
  medicine: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "medicine",
    required: true,
  },
    supplier: {
    type: mongoose.Schema.ObjectId,
    ref: "supplier",
    required: true
  },
  stock: {
    type: Number,
    required: true,
    min: 0
  },
  batchNo: String,
  lastUpdated: {
    type: Date,
    default: Date.now
  },
    expireDate:{
        type:Date
    }
});




export const inventoryModel= mongoose.model("inventory" , inventorySchema)

