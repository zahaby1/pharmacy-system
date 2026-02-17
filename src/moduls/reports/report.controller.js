import { PurchaseModel } from "../../../DB/models/purchase.model.js"
import { reportModel } from "../../../DB/models/report.model.js"
import { saleModel } from "../../../DB/models/sale.model.js";



export const addReport=async(req,res,next)=>{
    try {

        if (req.user.role!=="admin") {
            return res.status(400).json({message:"you can not add report" })
        }
        
        const {from, to,type} = req.body

        if (!from || !to) {
        return res.status(400).json({ message: "from and to dates are required" });
        }

        const start = new Date(from);
        start.setHours(0, 0, 0, 0);

        const end = new Date(to);
        end.setHours(23, 59, 59, 999);

        const purchaseAgg = await PurchaseModel.aggregate([
        { $match: { purchaseDate: { $gte: start, $lte: end } } },
        { $unwind: "$medicines" },
        {
            $group: {
            _id: null,
            totalPurchases: {
                $sum: {
                $multiply: [
                    "$medicines.quantity",
                    "$medicines.unitCost"
                ]
                }
            }
            }
        }
        ]);

        const salesAgg= await saleModel.aggregate([
            {$match:{createdAt:{$gte:start,$lte:end}}},
            {$unwind:"$medicines"},
            {$group:{
                _id: null,
                totalSales:{
                    $sum:{
                        $multiply:[
                            "$medicines.quantity",
                            "$medicines.unitPrice"
                        ]
                    }
                }
            }}
        ])

        const totalSales = salesAgg[0]?.totalSales || 0;
        const totalPurchases = purchaseAgg[0]?.totalPurchases || 0;

        const totalProfit=totalSales-totalPurchases

        const existingReport = await reportModel.findOne({
        from: start,
        to: end,
        type
        });

        if (existingReport) {
        return res.status(400).json({ message: "Report already exists" });
        }

        const report= await reportModel.create({
            from:start,
            to:end,
            type,
            generatedBy:req.user._id,
            totalSales:totalSales,
            totalPurchases,
            totalProfit
        })
        

        return res.status(200).json({message:"report added successfully", report})

    } catch (error) {
        return res.status(500).json({message:"error server" , error:error.message})
    }
}

export const getAllReports=async(req,res,next)=>{
    try {
        if (req.user.role==="admin") {
            const allReports= await reportModel.find()
            return res.status(200).json({message:"allReports found successfully", allReports})
        }
        return res.status(400).json({message:"you can not do this action" })
    } catch (error) {
        return res.status(500).json({message:"error server" , error})
    }
}


export const getReportById=async(req,res,next)=>{
    try {
        const{id}=req.params
        if (req.user.role==="admin") {
            const currentReport= await reportModel.findById(id)
            return res.status(200).json({message:"currentReport found successfully", currentReport})
        }
        return res.status(400).json({message:"you can not do this action" })

    } catch (error) {
        return res.status(500).json({message:"error server" , error:error.message})
    }
}


export const deleteReportById=async(req,res,next)=>{
    try {
        const{id}=req.params
        if (req.user.role==="admin") {
            const currentReport= await reportModel.findByIdAndDelete(id)
            return res.status(200).json({message:"currentReport found successfully and deleted", currentReport})
        }
        return res.status(400).json({message:"you can not do this action" })

    } catch (error) {
        return res.status(500).json({message:"error server" , error:error.message})
    }
}

