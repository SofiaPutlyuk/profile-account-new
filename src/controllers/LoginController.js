const User = require("../models/UserAccount")
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email, password })
        if (!user) return res.status(400).json({ message: "Невірний пароль" })
        res.json({ message: "Успішний логін ", user: { id: user._id, email: user.email} })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }

}