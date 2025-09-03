const mongoose = require("mongoose")

const contactSchema = new mongoose.Schema({
    name: 
    {
        type: String,
        // required: [true, 
    }, 
    email: 
    {
        type: String,
        // required: [true, "Lastname is required"]
    },
    address:
    {
        type:String
    }
   
})
const contact = mongoose.model("contactInfo", contactSchema)
module.exports = contact;