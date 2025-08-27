const express = require('express')
const verifyToken = require('../middlewares/verifyToken.js')
const {getUsers, register, login} = require('../controllers/users.controller.js')
const usersRouter = express.Router()
const usersController = require('../controllers/users.controller.js')
const multer = require('multer')


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix + '.' + file.mimetype.split('/')[1] )
  }
})

const fileFilter = (req, file, cb) => {
  const fileType = file.mimetype.split('/')[0]

  if (fileType == 'image') {
    return cb(null, true)
  } else {
    return cb({status: "FAIL", status: 400}, false)
  }
  
}

const upload = multer ({ storage: storage}, {fileFilter: fileFilter})



usersRouter
  .get('/', verifyToken, usersController.getUsers)
  .post('/register', upload.single('avatar'), usersController.register)
  .post('/login', usersController.login)

module.exports = usersRouter
