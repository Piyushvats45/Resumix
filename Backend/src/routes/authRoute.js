const express = require('express');
const { register, login, logout, getMe } = require('../controllers/authController');
const { authUser } = require('../middlewares/authMiddleware');

const authRouter = express.Router()

/* POST /api/auth/register */
authRouter.post('/register', register)

/* POST /api/auth/login */
authRouter.post('/login', login)

/* GET /api/auth/logout */
authRouter.get('/logout', logout)

/* GET /api/auth/get-me */
authRouter.get('/get-me',authUser, getMe)

module.exports = authRouter