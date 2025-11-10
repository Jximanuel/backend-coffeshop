const express = require("express");
const router = express.Router();
const orderController = require("../controller/orderController");

// Gunakan :IDuser agar parameter bisa dikirim dari URL
router.post("/create/:IDuser", orderController.createOrder);

router.get("/getallorder", orderController.getAllOrder);
router.put("/updatestatus", orderController.updateOrderStatus);
router.delete("/delete/:orderId", orderController.deleteOrder);
router.get("/getbyuser/:IDuser", orderController.getOrderByUser)

module.exports = router;
