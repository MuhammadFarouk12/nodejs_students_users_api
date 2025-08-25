const teachersArray = require('../data/teachers.data.json')
const { body, validationResult } = require('express-validator')
const Teacher = require('../models/teachers.model.js')

const getTeachers = async (req, res) => {
  res.json(await Teacher.find())
  res.end()
}

async function getATeacher(req, res){
  const targetedTeacherIndex = req.params.teacherId
  const targetedTeacher = await Teacher.find({_id: targetedTeacherIndex})
  if(targetedTeacher){
    res.json(targetedTeacher) 
  } else {
    res.status(404).json({"msg": "Hmmmmm... the teacher with id ${req.params.teacherId} doesn't exist 404"})
  }
  res.end()
}

 async function addTeacher(req, res) {
  const errors = validationResult(req)
  if (errors.isEmpty()) {
    // teachersArray.push(req.body)
    await (new Teacher(req.body)).save()
    res.json({msg: "Added Successfully"})
  } else {
    res.status(400).json(errors)
  }
 res.end()
}

async function editTeacher(req, res) {
  const errors = validationResult(req)
  if (errors.isEmpty()) {
    await Teacher.updateOne({_id: req.params.teacherId}, req.body)
    res.json(await Teacher.find({_id: req.params.teacherId}))
  } else {
    res.status(400).json(errors)
  }
}

const deleteTeacher = async (req, res) => {
  try {
    await Teacher.deleteOne({_id: req.params.teacherId}) 
    res.json({msg: `Teacher ${req.params.teacherId} Deleted Successfully`})
  } catch (error) {
    res.status(404).json({msg: `Teacher ${req.params.teacherId} Doesn't Exist 404`})
  }
}

module.exports = { getTeachers, getATeacher, addTeacher, editTeacher, deleteTeacher}
