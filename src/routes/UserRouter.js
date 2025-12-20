const express = require("express")
const router = express.Router()
const userController = require("../controllers/UserController")
const loginController = require("../controllers/LoginController")
router.get("/" , userController.getCurrentUser)
router.post("/" , userController.createNewUser)
router.put("/:id" , userController.updateUser)
router.post("/login" , loginController.loginUser)
module.exports = router
