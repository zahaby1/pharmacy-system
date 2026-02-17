import { inventoryModel } from "../../../DB/models/inventory.model.js";
import { saleModel } from "../../../DB/models/sale.model.js"


export const addsales = async (req, res) => {
  try {
    const { medicines } = req.body;

    // تحقق من المخزون
    for (const item of medicines) {
      const inv = await inventoryModel.findOne({ medicine: item.medicine });

      if (!inv || inv.stock < item.quantity) {
        return res.status(400).json({
          message: `Not enough stock for medicine ${item.medicine}`
        });
      }
    }

    // خصم الكميات من المخزون
    for (const item of medicines) {
      const inv = await inventoryModel.findOne({ medicine: item.medicine });
      inv.stock -= item.quantity;
      inv.lastUpdated = new Date();
      await inv.save();
    }

    // إنشاء البيع
    const sale = await saleModel.create({
        soldBy:req.user._id,
        ...req.body});

    return res.status(200).json({ message: "Sale added successfully", sale });

  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};



export const getAllsales=async(req,res,next)=>{
    try {
        if (req.user.role==="admin") {
            const allSales= await saleModel.find()
            return res.status(200).json({message:"allSales found successfully", allSales})
        }
        return res.status(400).json({message:"you can not do this action" })
    } catch (error) {
        return res.status(500).json({message:"error server" , error})
    }
}


export const getSaleById=async(req,res,next)=>{
    try {
        const{id}=req.params
        if (req.user.role==="admin") {
            const currentSale= await saleModel.findById(id)
            return res.status(200).json({message:"currentSale found successfully", currentSale})
        }
        return res.status(400).json({message:"you can not do this action" })

    } catch (error) {
        return res.status(500).json({message:"error server" , error:error.message})
    }
}


