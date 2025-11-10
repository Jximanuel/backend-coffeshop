const express  = require("express")
const mysql = require("mysql2")
const cors = require("cors")
const brcypt = require("bcryptjs")
const bodyParser = require("body-parser")
const authRouter = require("./src/routes/routers")
const productRouter = require("./src/routes/productRoutes")
const orderRouter = require("./src/routes/orderRoutes")



require("dotenv").config()

const app = express()
app.use(cors())
app.use(bodyParser.json())



app.use("/api/auth", authRouter)
app.use("/api/product",  productRouter );
app.use("/api/order", orderRouter)



const PORT = 5000;
app.listen(PORT, () => console.log("server berjalann di port 5000"))