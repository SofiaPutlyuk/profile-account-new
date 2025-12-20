const mongoose = require("mongoose")
const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/account",
            {
                family: 4
            }
        )
        console.log("MongoDB підключено успішно")
    } catch (error) {
        console.log("Помилка підключення", error)
        process.exit(1)
    }
}
module.exports = connectDB