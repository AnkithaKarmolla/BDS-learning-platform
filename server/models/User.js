const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  phone: String,
  password: String,
  role: String,     // student or teacher
  year: String,
  points: {
    type: Number,
    default: 0
  },
  badge: {
    type: String,
    default: "None"
  }
});

module.exports = mongoose.model("User", UserSchema);
