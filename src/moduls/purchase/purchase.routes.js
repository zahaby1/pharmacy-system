


import { Router } from "express";

import { Protect } from "../../midelware/Auth.protect.js";
import { addPurchase, getAllPurchases, getPurchaseById } from "./purchase.controller.js";


const PurchaseRouter=Router()

PurchaseRouter.post("/add",Protect,addPurchase)
PurchaseRouter.get("/",Protect,getAllPurchases)
PurchaseRouter.get("/:id",Protect,getPurchaseById)


export default PurchaseRouter
