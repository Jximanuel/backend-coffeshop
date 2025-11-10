const express = require("express")
const router = express.Router()
const productController = require("../controller/productController")
const upload  = require("../middleware/imageMiddleware")
const orderController = require("../controller/orderController")


router.post("/postProduct", upload.single("imageProduct"), productController.uploadProduct)
router.get("/getallproduct", productController.getAllProduct)
router.delete("/deleteproduct", productController.deleteProduct)



module.exports = router

