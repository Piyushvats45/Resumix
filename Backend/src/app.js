const express = require('express')
const cookieParser = require('cookie-parser')
const cors = require('cors')

const app = express()


app.use(cors({
    origin: [
    "http://localhost:5173",
    "https://resumix-nk8p.onrender.com"
  ],
    credentials: true
}))

app.use(express.json())
app.use(cookieParser())

const authRouter = require('./routes/authRoute')
const interviewRouter = require('./routes/interviewRoute')

app.use('/api/auth', authRouter)
app.use('/api/interview', interviewRouter)

module.exports = app