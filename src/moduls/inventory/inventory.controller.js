import { inventoryModel } from "../../../DB/models/inventory.model.js"


export const getAllInventory=async(req,res,next)=>{
    try {
        const allInventory=await inventoryModel.find()
        res.status(200).json({message:"all inventory found", allInventory})
        
    } catch (error) {
        res.status(500).json({message:"error server" , error})
    }
}

