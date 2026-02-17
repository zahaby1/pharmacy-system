

import { Router } from "express";

import { Protect } from "../../midelware/Auth.protect.js";
import { addMedicines, deleteMedicine, getMedicineById, getMedicines, updateMedicine } from "./medicine.controller.js";

const medicineRouter=Router()

medicineRouter.post("/add",Protect,addMedicines)
medicineRouter.get("/all",Protect,getMedicines)
medicineRouter.get("/:id",Protect,getMedicineById)
medicineRouter.patch("/:id",Protect,updateMedicine)
medicineRouter.delete("/:id",Protect,deleteMedicine)


export default medicineRouter


