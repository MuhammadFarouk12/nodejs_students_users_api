let studentsArray = require('../data/students.data.json')
const { body, validationResult } = require('express-validator')

const getStudents = (req, res)=>{
  res.json(studentsArray)
  res.end()
}

const addStudent = (req, res)=>{
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    res.status(400).json(errors)
  }
  else {
    studentsArray.push({ "id": studentsArray.length, ...req.body})
    res.json(studentsArray)
  }
  res.end()
}

const editStudent = (req, res)=>{
  const erros = validationResult(req)
  console.log(erros.isEmpty() ? "There is not errors" : "There are errors")

  if (!erros.isEmpty()) {
    res.status(400).json(erros)
  } 
  else {
      const stdid = req.params.studentId
      studentsArray[stdid] = {...studentsArray[stdid], ...req.body}
      let successMsg = '' 
      for (const val in req.body) {
      successMsg += `${val}: ${req.body[val]}, ` 
    }
    res.json(`Student number: ${stdid} has now the value(s) ${successMsg}`)
  }
  res.end()
}

const getAStudent = (req, res)=>{
  const targetedStudent = studentsArray[req.params.studentId]
  if (targetedStudent) {
    res.status(200).json(targetedStudent)
  } else {
    res.status(404).json({msg: `Hmmmmm... the student with id ${req.params.studentId} doesn't exist 404`})
  }
  res.end()
}

module.exports = {
  getStudents,
  addStudent,
  editStudent,
  getAStudent
}
