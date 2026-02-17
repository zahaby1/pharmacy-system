

import mongoose from "mongoose";

const PurchaseSchema= mongoose.Schema({
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },

    purchaseDate: {
        type: Date,
        default: Date.now
    },
    medicines: {
        type: [
        {
            medicine: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "medicine",
            required: true
            },
            quantity: {
            type: Number,
            required: true,
            min: 1
            },
            unitCost: {
            type: Number,
            required: true,
            min: 0
            }
        }
        ],
        validate: {
            validator: function (medicines) {
                const ids = medicines.map(m => m.medicine.toString());
                return ids.length === new Set(ids).size;
            },
            message: "Duplicate medicine in same purchase is not allowed"
        }
    }
})



export const PurchaseModel= mongoose.model("Purchase" , PurchaseSchema)
