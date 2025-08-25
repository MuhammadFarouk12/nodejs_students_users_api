const mongoose = require('mongoose') 
mongoose.connect('mongodb://localhost:27017/oeams')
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
