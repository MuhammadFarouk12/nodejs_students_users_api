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
    res.json(req.body)
  } else {
    res.json(errors)
  }
 res.end()
}


module.exports = { getTeachers, getATeacher, addTeacher}
