const express = require("express")
const router = express.Router()
const contactsController = require("../controllers/ContactsController")
router.get("/", contactsController.getContacts)
router.post("/", contactsController.postContacts)
module.exports = router