const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
  username: String,
  password: String,
  role: {
    type: String,
    default: "customer" // or "admin"
  }
})

module.exports = mongoose.model("User", userSchema)