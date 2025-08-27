const mongoose = require('mongoose')
const validator = require('validator')
const { ADMIN, USER, MANAGER } =  require('../utils/roles.js')
const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    unique: true,
    required: true,
    validate: [validator.isEmail, "This is not a correct Email"]
  },
  password: {
    type: String,
    required: true,
  },
  token: {
    type: String
  },
  role: {
    type: String,
    enum: [ADMIN, USER, MANAGER],
    default: USER
  },
  avatar: {
    type: String,
    default: '/uploads/profile.png'
  }
})
module.exports = mongoose.model('User', userSchema)
