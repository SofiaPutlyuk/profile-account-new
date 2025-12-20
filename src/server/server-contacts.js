const express = require("express")
const app = express()
const cors = require("cors")
const connectDB = require("../db")
const routerContacts = require("../routes/ContactRouter")
const PORT = 5001
connectDB()
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}))
app.use(express.json())
app.use("/api/user/contacts" , routerContacts)
app.listen(PORT , () => {
    console.log(`Сторінку знайдено ${PORT}`)
})