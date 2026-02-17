
import { Router } from "express";
import{  getUserbyId, login, regester, UpdateMe}  from "./user.controller.js";
import { Protect } from "../../midelware/Auth.protect.js";

const userRouter=Router()
userRouter.post("/rejester",regester)
userRouter.post("/login",login)
userRouter.get("/",Protect,getUserbyId)
userRouter.patch("/updateMe",Protect,UpdateMe)

export default userRouter
