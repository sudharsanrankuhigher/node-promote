const express = require("express");
const { homegetDetails } = require("../controller/userHomeController");
const authMiddleware = require("../middleware/authMiddleware");



//router object

const router = express.Router(); 

// get user home view
router.get('/home-details', authMiddleware, homegetDetails)



module.exports = router
