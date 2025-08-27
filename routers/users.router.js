const express = require('express')
const verifyToken = require('../middlewares/verifyToken.js')
const {getUsers, register, login} = require('../controllers/users.controller.js')
const usersRouter = express.Router()
const usersController = require('../controllers/users.controller.js')

usersRouter
  .get('/', verifyToken, usersController.getUsers)
  .post('/register', usersController.register)
  .post('/login', usersController.login)

module.exports = usersRouter
