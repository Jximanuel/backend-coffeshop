const express = require("express")
const router = express.Router()
const authController = require("../controller/authController")
const {getUserbyEmail} = require("../controller/userController")
const userController = require("../controller/userController")

router.post("/signup", authController.signup)
router.post("/login", authController.signin)
router.get("/email", getUserbyEmail)
router.delete("/delete", authController.deleteUserFunction)
router.get("/getalluser", userController.getAllUser)


module.exports = router

