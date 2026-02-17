

import { Router } from "express";

import { Protect } from "../../midelware/Auth.protect.js";
import { getAllInventory } from "./inventory.controller.js";


const inventoryRouter=Router()

inventoryRouter.get("/all",Protect,getAllInventory)



export default inventoryRouter
