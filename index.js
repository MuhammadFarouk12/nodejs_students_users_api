const express = require('express')
const app = express()
const studentsRouter = require('./routers/students.routers.js')
const teachersRouter = require('./routers/teachers.routers.js')

app.use(express.json())
app.use('/api/students', studentsRouter)
app.use('/api/teachers', teachersRouter)

app.listen(8080, ()=>{
  console.log("listening on 8080")
})
