const Student = require('../models/students.model.js')
const { body, validationResult } = require('express-validator')
const {SUCCESS, FAIL, ERROR} = require('../utils/httpStatusText.js')

const getStudents = async (req, res)=>{
  const limit = req.query.limit || 2
  const page = req.query.page || 2
  let skip = (page - 1) * limit
  res.json({
    status: SUCCESS,
    data: {
      "students": await Student.find({}, {__v: false}).limit(limit).skip(skip)
    }
})
  res.end()
}

const addStudent = async (req, res)=>{
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    res.status(400).json({status: FAIL, data: null, message: errors.errors[0].msg})
  }
  else {
    const newStudent = await new Student(req.body)
    newStudent.save()
    res.status(200).json({status: SUCCESS, data: newStudent})
  }
  res.end()
}

const editStudent = async (req, res)=>{
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    res.status(400).json({status: FAIL, message:errors.errors[0].msg})
  } 
  else {
    const stdid = req.params.studentId
    try{
      await Student.updateOne({_id: stdid}, {$set: req.body})
      res.json({status: SUCCESS, data: {_id: stdid}})
    } catch (err){
      res.status(404).json({status: ERROR, data: null, message: err.message})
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
      res.status(200).json({
        "status": SUCCESS,
        "data": {
          "student": targetedStudent
        }
      })
    } else {
      res.status(404).json({status: FAIL, data: {student: "Student Not Found"}})
    }
  } catch (err) {
     res.status(400).json({status: ERROR, data: null, message: err.message, code: 400}) 
  }
  res.end()
}

const deleteAStudent = async(req, res) => {
  stdId = req.params.studentId
  try {
    await Student.deleteOne({_id: stdId})
    res.json({
      "status": SUCCESS,
      "data": null
    })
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
