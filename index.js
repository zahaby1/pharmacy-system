config()
import { config } from 'dotenv'
import { DBconnection } from './DB/connection.js'
import inventoryRouter from './src/moduls/inventory/inventory.routes.js'
import medicineRouter from './src/moduls/medicines/medicine.routes.js'
import PurchaseRouter from './src/moduls/purchase/purchase.routes.js'
import reportRouter from './src/moduls/reports/report.routes.js'
import salesRouter from './src/moduls/sales/sales.routes.js'
import supplierRouter from './src/moduls/suppliers/supplier.routes.js'
import userRouter from './src/moduls/users/user.router.js'
import express from 'express'
   const app = express()
   const port=process.env.port

   app.use(express.json())


app.use("/api/auth",userRouter)
app.use("/api/medicine",medicineRouter)
app.use("/api/suppliers",supplierRouter)
app.use("/api/purchases",PurchaseRouter)
app.use("/api/sales",salesRouter)
app.use("/api/reports",reportRouter)
app.use("/api/inventory",inventoryRouter)






DBconnection()

   app.listen(port,()=>{
      console.log(`server is listen on ${port}`);
   })


