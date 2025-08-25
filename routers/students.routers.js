const express = require('express')
const router = express.Router()
const controllers = require('../controllers/students.controllers.js')
const { validateAddStudent, validateEditStudent } = require('../validators/students.validator.js')


router
  .post('/', validateAddStudent ,controllers.addStudent)
  .patch('/:studentId', validateEditStudent, controllers.editStudent)
  .get('/:studentId', controllers.getAStudent)
  .get('/', controllers.getStudents)
  .delete('/:studentId', controllers.deleteAStudent)

module.exports = router
