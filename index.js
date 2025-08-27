const express = require('express')
const app = express()
const studentsRouter = require('./routers/students.routers.js')
const teachersRouter = require('./routers/teachers.routers.js')
const usersRouter = require('./routers/users.router.js')
const path = require('path')
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
app.use('/api/students', studentsRouter)
app.use('/api/teachers', teachersRouter)
app.use('/api/users/', usersRouter)

app.all('*path', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});


app.use((err, req, res, next)=>{
  return res.status(404).json({status: "error", message: err.message})
})


app.listen(8080, ()=>{
  console.log("listening on 8080")
})
