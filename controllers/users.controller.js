const User = require('../models/users.model.js')
const {SUCCESS, FAIL, ERROR} = require('../utils/httpStatusText.js')
const getToken = require('../utils/generateToken.js')
const bcrypt = require('bcryptjs')
const getUsers = async (req, res) => {
  try {
    res.status(200).json({status: SUCCESS, data: await User.find({}, {"password": false, _id: false, __v: false})})
  } catch (error) {
    res.status(500).json({status: ERROR, data: null})
  }
  res.end()
}



const register = async (req, res) => {
  const {firstName, lastName, email, password} = req.body
  const hashedPassword = await bcrypt.hash(password, 10)
  try {
    const newUser = await new User({
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: await bcrypt.hash(password, 10),
        role: req.body.role || "USER",
        avatar: req.file.filename
      })
    const token = await getToken({email: newUser.email, id: newUser._id, role: newUser.role}, '1d')
    newUser.token = token 
    await newUser.save()
    const userWithNoPassword = await User.find({email}, {"password": false, _id: false, __v: false})
    res.json({status: SUCCESS, data: {"user": userWithNoPassword}})
    res.json({"Blue": "Blue"})
  } catch (error) {
    res.status(400).json({status: ERROR, message: error.message, data: null})
  }
}



const login = async (req, res) => {
  const {email, password} = req.body
  const user = await User.findOne({email})
  if (user) {
    const hashedPassword = user.password
    const matched = await bcrypt.compare(password, hashedPassword)
    // console.log(req.headers)
    if (matched) {
      res.json({status: SUCCESS, data: {
        token: await getToken({email: user.email, id: user._id, role: user.role}, '1d')
        // token: user.token
      }}) 
    } else {
      res.json({status: ERROR, data: {message: "Your password is not correct"}}) 
    }
  }
  res.end()
}

module.exports = {
  getUsers,
  register,
  login
}
