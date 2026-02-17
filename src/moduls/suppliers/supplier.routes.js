

import { Router } from "express";

import { Protect } from "../../midelware/Auth.protect.js";
import { addSupplier, deleteSuppliers, getAllSuppliers, updateSuppliers } from "./supplier.controller.js";

const supplierRouter=Router()

supplierRouter.post("/add",Protect,addSupplier)
supplierRouter.get("/",Protect,getAllSuppliers)
supplierRouter.patch("/:id",Protect,updateSuppliers)
supplierRouter.delete("/:id",Protect,deleteSuppliers)

export default supplierRouter
