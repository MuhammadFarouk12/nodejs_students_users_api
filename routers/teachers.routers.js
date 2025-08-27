const express = require('express')
const teachersRouter = express.Router()
const teachersControllers = require('../controllers/teachers.controllers.js')
const { teacherAddValidation, teacherEditValidation } = require('../validators/teachers.validator.js')
const verifyToken = require('../middlewares/verifyToken.js')

teachersRouter
  .get('/', verifyToken, teachersControllers.getTeachers)
  .get('/:teacherId', verifyToken, teachersControllers.getATeacher)
  .post('/', verifyToken, teacherAddValidation, teachersControllers.addTeacher)
  .patch('/:teacherId', verifyToken, teacherEditValidation, teachersControllers.editTeacher)
  .delete('/:teacherId', verifyToken, teachersControllers.deleteTeacher)

module.exports = teachersRouter
