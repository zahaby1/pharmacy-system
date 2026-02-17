import { inventoryModel } from "../../../DB/models/inventory.model.js";
import { PurchaseModel } from "../../../DB/models/purchase.model.js"


export const addPurchase = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    const { medicines,supplier,batchNo,expireDate,quantity,unitCost} = req.body;

    if (!medicines || medicines.length === 0) {
      return res.status(400).json({ message: "Medicines are required" });
    }

    // تحديث المخزون
    for (const item of medicines) {
      let inv = await inventoryModel.findOne({ 
        medicine: item.medicine,
    supplier: item.supplier, 
    batchNo: item.batchNo,
    expireDate: item.expireDate });

      if (!inv) {
        inv = await inventoryModel.create({
        medicine: item.medicine,
        supplier: item.supplier,
        batchNo: item.batchNo,
        expireDate: item.expireDate,
        stock: item.quantity,
        lastUpdated: new Date()
        });
      } else {
        inv.stock += item.quantity;
        inv.lastUpdated = new Date();
        await inv.save();
      }
    }

    // إنشاء الـ Purchase
    const purchase = await PurchaseModel.create(
       { createdBy:req.user._id,
        ...req.body});

    return res.status(201).json({
      message: "Purchase added successfully",
      purchase
    });

  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};



export const getAllPurchases=async(req,res,next)=>{
    try {
        // const {name,category,price,supplier}=req.body
        if (req.user.role==="admin") {
            const allPurchase= await PurchaseModel.find()
            return res.status(200).json({message:"purchases found successfully", allPurchase})
        }
        return res.status(400).json({message:"you can not do this action" })

    } catch (error) {
        return res.status(500).json({message:"error server" , error})
    }
}


export const getPurchaseById=async(req,res,next)=>{
    try {
        // const {name,category,price,supplier}=req.body
        const{id}=req.params
        if (req.user.role==="admin") {
            const currentPurchase= await PurchaseModel.findById(id)
            return res.status(200).json({message:"purchase found successfully", currentPurchase})
        }
        return res.status(400).json({message:"you can not do this action" })

    } catch (error) {
        return res.status(500).json({message:"error server" , error})
    }
}


