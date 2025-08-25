const url = "mongodb://localhost:27017/oeams"
const mongoose = require('mongoose')
mongoose.connect(url).then(_=>{})

const studentsSchema = new mongoose.Schema({
  f_name: {
    type: String,
    required: true
  },
  m_names: {
    type: String,
    required: false
  },
  l_name: {
    type: String,
    required: true
  },
  l_name: {
    type: String,
    required: true
  },
  phone_number:{
    type: Number,
    required: true
  },
  first_term_id: {
    type: Number,
    required: true
  }
})

module.exports = mongoose.model('Student', studentsSchema)
