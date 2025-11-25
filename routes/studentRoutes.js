const express = require("express");
const { getStudents, getStudentById, createStudent, updateStudent, deleteStudent } = require("../controller/studentController");

//router object
const router = express.Router();


//routes

//Get all students data
router.get('/getall', getStudents)

//get student get by id
router.get('/get=:id', getStudentById)

// create student details

router.post('/create', createStudent)

//update student
router.put('/update=:id', updateStudent)

//delete student

router.delete('/delete=:id', deleteStudent)


module.exports = router