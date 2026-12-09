const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    resetToken: String,       // random string used for password reset
    resetTokenExpiry: Date,   // time after which the link stops working
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
