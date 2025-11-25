const express = require("express");
const { registerUser, login, verifyOTP, createPassword, getUserMe, aboutUser } = require("../controller/userController");
const authMiddleware = require('../middleware/authMiddleware');


//router object

const router = express.Router();


//routes

//register
router.post('/register', registerUser)

//login 
router.post('/login', login)

//verify otp
router.post('/verifyOtp', verifyOTP)

//create password
router.post('/createPassword', createPassword)

//get user details
router.get('/me', authMiddleware, getUserMe)

//about user

router.post('/aboutUser', authMiddleware, aboutUser)



module.exports = router