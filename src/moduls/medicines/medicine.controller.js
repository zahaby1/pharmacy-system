import { medicineModel } from "../../../DB/models/medicine.model.js"


export const getMedicines=async(req,res,next)=>{
    try {
        const allMedicines=await medicineModel.find()
        res.status(200).json({message:"all medicines found", allMedicines})
        
    } catch (error) {
        res.status(500).json({message:"error server" , error})
    }
}

export const addMedicines=async(req,res,next)=>{
    try {
        const {name,category,price,supplier}=req.body
        if (req.user.role==="admin"|| req.user.role==="pharmaciest") {
            
            const Medicine=await medicineModel.create({name,category,price,supplier})
            return res.status(200).json({message:"all medicines found", Medicine})
        }
        
    } catch (error) {
        return res.status(500).json({message:"error server" , error})
    }
}

export const updateMedicine=async(req,res,next)=>{
    try {
        const {name,category,price,supplier}=req.body
        const id=req.params.id

        if (req.user.role==="admin"|| req.user.role==="pharmaciest") {
            
            const Medicine=await medicineModel.findByIdAndUpdate(id,{name,category,price,supplier},{new:true})
            return res.status(200).json({message:" medicine found and updated", Medicine})
        }
        return res.status(400).json({message:"this medicine is not exist"})
    } catch (error) {
        return res.status(500).json({message:"error server" , error})
    }
}

export const deleteMedicine=async(req,res,next)=>{
    try {
        const id=req.params.id
        if (req.user.role==="admin") {
            const Medicine=await medicineModel.findByIdAndDelete(id)
            if (!Medicine) {
                return res.status(400).json({message:"this medicine is not exist"})
            }
            return res.status(200).json({message:" medicine found and deleted", Medicine})
        }
        return res.status(400).json({message:"you can not do this action"})

    } catch (error) {
        return res.status(500).json({message:"error server" , error})
    }
}

export const getMedicineById=async(req,res,next)=>{
    try {
        const id=req.params.id
        const currentMedicine=await medicineModel.findById(id)
        console.log(currentMedicine);
        if (!currentMedicine) {
            
            return res.status(400).json({message:"this medicine is not exist"})
        }
        return res.status(200).json({message:"current medicines found", currentMedicine})
        
    } catch (error) {
        res.status(500).json({message:"error server" , error})
    }
}


