
import { Router } from "express";

import { Protect } from "../../midelware/Auth.protect.js";
import { addReport, deleteReportById, getAllReports, getReportById } from "./report.controller.js";


const reportRouter=Router()

reportRouter.post("/add",Protect,addReport)
reportRouter.get("/",Protect,getAllReports)
reportRouter.get("/:id",Protect,getReportById)
reportRouter.delete("/:id",Protect,deleteReportById)

export default reportRouter