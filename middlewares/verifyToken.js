const {SUCCESS, FAIL, ERROR} = require('../utils/httpStatusText.js')
const jwt = require('jsonwebtoken')
const verifyToken = (req, res, next)=>{
  const authHeader = req.headers['authorization'] || req.headers['Authorization']
  if (!authHeader) {
    res.status(401).json({status: FAIL, data: {message: "You have to login and send your token"}})
    res.end()
  }
  const token = authHeader.split(' ')[1]
  try {
    const currentUser = jwt.verify(token, process.env.JWT_SECRET_KEY)
    req.currentUser = currentUser
    next()
  } catch (error) {
    res.status(401).json({status: FAIL, data: {message: error.message}})
    res.end()
  }
}

module.exports = verifyToken
