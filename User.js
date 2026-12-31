// User model - stores student details
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true } // this will be the hashed password
});

module.exports = mongoose.model('User', userSchema);
