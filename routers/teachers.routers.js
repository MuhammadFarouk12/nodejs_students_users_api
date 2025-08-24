const express = require('express')
const teachersRouter = express.Router()
const teachersControllers = require('../controllers/teachers.controllers.js')

teachersRouter
  .get('/', teachersControllers.getTeachers)
  .get('/:teacherId', teachersControllers.getATeacher)
  .post('/', teachersControllers.addTeacher)

module.exports = teachersRouter
