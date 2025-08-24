const express = require('express')
const teachersRouter = express.Router()
const teachersControllers = require('../controllers/teachers.controllers.js')
const { teacherAddValidation, teacherEditValidation } = require('../validators/teachers.validator.js')

teachersRouter
  .get('/', teachersControllers.getTeachers)
  .get('/:teacherId', teachersControllers.getATeacher)
  .post('/', teacherAddValidation, teachersControllers.addTeacher)
  .patch('/:teacherId', teacherEditValidation, teachersControllers.editTeacher)

module.exports = teachersRouter
