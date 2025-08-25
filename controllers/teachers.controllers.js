const teachersArray = require('../data/teachers.data.json')
const { body, validationResult } = require('express-validator')

const getTeachers = (req, res) => {
  res.json(teachersArray)
  res.end()
}

function getATeacher(req, res){
  const targetedTeacher = teachersArray[req.params.teacherId]
  if(targetedTeacher){
    res.json(targetedTeacher) 
  } else {
    res.status(404).json({"msg": "Hmmmmm... the teacher with id ${req.params.teacherId} doesn't exist 404"})
  }
  res.end()
}

function addTeacher(req, res) {
  const errors = validationResult(req)
  if (errors.isEmpty()) {
    teachersArray.push(req.body)
    res.json({msg: "Added Successfully"})
  } else {
    res.status(400).json(errors)
  }
 res.end()
}

function editTeacher(req, res) {
  const errors = validationResult(req)
  if (errors.isEmpty()) {
    teachersArray[req.params.teacherId] = {...teachersArray[req.params.teacherId], ...req.body}
    res.json(teachersArray[req.params.teacherId])
    console.log(req.body)
  } else {
    res.status(400).json(errors)
  }
}

const deleteTeacher = (req, res) => {
  teachersArray.splice(req.params.teacherId, 1)
  res.json({msg: `Teacher ${req.params.teacherId} Deleted Successfully`})
}

module.exports = { getTeachers, getATeacher, addTeacher, editTeacher, deleteTeacher}
