const mongoose = require("mongoose")
const User = require("../models/UserAccount")
exports.getCurrentUser = async(req,res) => {
const users = await User.find()
res.json(users)
}
exports.createNewUser = async(req,res) => {
    const {name , email , password} = req.body
    const user =  new User({name , email ,password})
    await user.save()
    res.status(201).json(user)

}
exports.updateUser = async(req , res) => {
    const {id} = req.params
    const {name , email , password } = req.body
    const updated = await User.findByIdAndUpdate(id , {name,email , password } , {new:true})
    res.json(updated)
}