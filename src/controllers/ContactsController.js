const Contact = require("../models/Contacts")
exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
exports.postContacts = async(req , res) => {
    try{
    const {name , number} = req.body
      console.log("BODY:", req.body)
    const contact = new Contact({name , number})
    await contact.save()
    res.status(200).json(contact)
    } catch(error){
        res.status(500).json({message:error.message})
    }
}
