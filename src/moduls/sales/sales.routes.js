

import { Router } from "express";

import { Protect } from "../../midelware/Auth.protect.js";
import { addsales, getAllsales, getSaleById } from "./sales.controller.js";


const salesRouter=Router()

salesRouter.post("/add",Protect,addsales)
salesRouter.get("/",Protect,getAllsales)
salesRouter.get("/:id",Protect,getSaleById)


export default salesRouter


