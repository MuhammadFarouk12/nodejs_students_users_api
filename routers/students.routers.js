const express = require('express')
const router = express.Router()
const controllers = require('../controllers/students.controllers.js')
const { validateAddStudent, validateEditStudent } = require('../validators/students.validator.js')
const verifyTokens = require('../middlewares/verifyToken.js')
const {MANAGER, USER, ADMIN} = require('../utils/roles.js')
const allowedTo = require('../middlewares/allowedTo.js')

router
  .post('/', verifyTokens, validateAddStudent ,controllers.addStudent)
  .patch('/:studentId', verifyTokens, validateEditStudent, controllers.editStudent)
  .get('/:studentId', verifyTokens, controllers.getAStudent)
  .get('/', verifyTokens, allowedTo(), controllers.getStudents)
  .delete('/:studentId', verifyTokens, 
    allowedTo(MANAGER, ADMIN),
    controllers.deleteAStudent)

module.exports = router
