const {SUCCESS, FAIL, ERROR } = require('../utils/httpStatusText.js')
module.exports = (...roles)=>{
  return (req, res, next)=>{
  console.log(req.currentUser.role)
    if (!roles.includes(req.currentUser.role)) {
      res.json({data: null, status: ERROR, message: "You are not a(n) " + roles.join(', nor a(n) ')})
    }
    next()
  }
}
