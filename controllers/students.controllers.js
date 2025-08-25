const Student = require('../models/students.model.js')

Student.find().then(data=>{
  // console.log(data)
})

let studentsArray = require('../data/students.data.json')
const { body, validationResult } = require('express-validator')

const getStudents = async (req, res)=>{
  res.json(await Student.find())
  res.end()
}

const addStudent = async (req, res)=>{
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    res.status(400).json(errors)
  }
  else {
    (await new Student(req.body)).save()
    res.json({data: await Student.find()})
  }
  res.end()
}

const editStudent = async (req, res)=>{
  const erros = validationResult(req)
  if (!erros.isEmpty()) {
    res.status(400).json(erros)
  } 
  else {
    const stdid = req.params.studentId
    try{
      await Student.updateOne({_id: stdid}, {$set: req.body})
      let successMsg = '' 
      for (const val in req.body) {
          successMsg += `${val}: ${req.body[val]}, ` 
        }
      res.json(`Student number: ${stdid} has now the value(s) ${successMsg}`)
    } catch (err){
      res.status(404).json(`Student number: ${stdid} doesn't exist`)
    }
  }
  res.end()
}

const getAStudent = async (req, res)=>{
  // const targetedStudent = studentsArray[req.params.studentId]
  let targetedStudent = req.params.studentId
  try{
    targetedStudent = await Student.findOne({_id: targetedStudent})
    if (targetedStudent) {
      res.status(200).json(targetedStudent)
    } else {
      res.status(404).json({msg: `Hmmmmm... the student with id ${req.params.studentId} doesn't exist 404`})
    }
  } catch (err) {
     res.json(err) 
  }
  res.end()
}

const deleteAStudent = async(req, res) => {
  stdId = req.params.studentId
  try {
    await Student.deleteOne({_id: stdId})
    res.json({msg: `Student with id ${stdId} deleted successfully`})
  } catch(err){
    res.status(404).json({msg: err})
  }
}














module.exports = {
  getStudents,
  addStudent,
  editStudent,
  getAStudent,
  deleteAStudent
}
