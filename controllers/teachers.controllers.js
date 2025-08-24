const teachersArray = require('../data/teachers.data.json')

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
 res.end()
}


module.exports = { getTeachers, getATeacher, addTeacher}
