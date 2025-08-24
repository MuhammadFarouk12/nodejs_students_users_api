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
    res.send("Added Successfully")
  } else {
    // console.log(req)
    for (const key in req) {
      if (req.hasOwnProperty(key)) {
        console.log(key)
      }
    }
    console.log(req.body)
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

module.exports = { getTeachers, getATeacher, addTeacher, editTeacher}

