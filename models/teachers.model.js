const mongoose = require('mongoose') 
require('dotenv').config()
mongoose.connect(process.env.URL)

const teacherSchema = new mongoose.Schema({
  f_name: {
    required: true,
    type: String
 },
  m_names: {
    type: String,
    required: false
  },
  l_name: {
    type: String,
    required: true
  },
  phone_number: {
    type: Number,
    required: true
  },
  salary: {
    type: Number,
    required: true
  }
})


module.exports = mongoose.model('Teacher', teacherSchema)
