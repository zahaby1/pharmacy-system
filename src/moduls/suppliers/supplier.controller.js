
import { suplierModel } from "../../../DB/models/supplier.model.js"



export const addSupplier=async(req,res,next)=>{
    try {
        // const {name,category,price,supplier}=req.body
        if (req.user.role==="admin"|| req.user.role==="pharmaciest") {
            const supplier= await suplierModel.create(req.body)
            return res.status(200).json({message:"supplier added successfully", supplier})
        }
        return res.status(400).json({message:"you can not add supplier" })

    } catch (error) {
        return res.status(500).json({message:"error server" , error})
    }
}


export const getAllSuppliers=async(req,res,next)=>{
    try {
        // const {name,category,price,supplier}=req.body
        if (req.user.role==="admin"|| req.user.role==="pharmaciest") {
            const allSupplier= await suplierModel.find()
            return res.status(200).json({message:"suppliers found successfully", allSupplier})
        }
        return res.status(400).json({message:"you can not do this action" })

    } catch (error) {
        return res.status(500).json({message:"error server" , error})
    }
}

export const updateSuppliers=async(req,res,next)=>{
    try {
        const id=req.params.id
        // const id=req.body
        if (req.user.role==="admin") {
            const currentSupplier= await suplierModel.findByIdAndUpdate(id,req.body,{new:true})
            if (!currentSupplier) {
                return res.status(400).json({message:"supplier is not exist" })
            }
            return res.status(200).json({message:"suppliers found successfully and updated", currentSupplier})
        }
        return res.status(400).json({message:"you can not do this action" })

    } catch (error) {
        return res.status(500).json({message:"error server" , error})
    }
}

export const deleteSuppliers=async(req,res,next)=>{
    try {
        const id=req.params.id
        // const id=req.body
        if (req.user.role==="admin") {
            const currentSupplier= await suplierModel.findByIdAndDelete(id)
            if (!currentSupplier) {
                return res.status(400).json({message:"supplier is not exist" })
            }
            return res.status(200).json({message:"suppliers found successfully and deleted", currentSupplier})
        }
        return res.status(400).json({message:"you can not do this action" })

    } catch (error) {
        return res.status(500).json({message:"error server" , error})
    }
}




