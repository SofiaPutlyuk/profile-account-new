const express = require("express")
const cors = require("cors")
const app = express()
const connectDB = require("../db")
const routerUser = require("../routes/UserRouter")
const PORT = 5000
connectDB()
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}))

app.use(express.json())
app.use("/api/user" , routerUser)
app.listen(PORT , () => {
    console.log(`Сторінку знайдено ${PORT}`)
})
