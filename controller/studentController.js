const db = require("../config/db");

//Get all student lsit
const getStudents = async (req, res) => { 
    try {
        const data = await db.query('SELECT * FROM students')
        if (!data) {
            return res.status(404).send({
                success: false,
                message: 'No record found'
            });
        }
        res.status(200).send({
            success: true,
            message: 'GET all students list',
            totalStudent: data[0].length,
            data: data[0]
        })
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'Error in get all students list api',
            error
        })
    }
};

// get student by id

const getStudentById = async (req, res) => {
    try {
        const studentId = req.params.id
        if (!studentId) {
            return res.status(404).send({
                success: false,
                message: "student not found"
            })
        }
        const data = await db.query('SELECT * FROM students WHERE id=?', [studentId])
        if (data[0].length === 0) {
            return res.status(404).send({
                success: false,
                message: 'No records found'
            })
        } 
        res.status(200).send({
            success: true,
            status: 200,
            message: 'Get single student record',
            studentDetails: data[0]
        })
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "error in get student by id",
            error
        })
    }
};
 
//create student
const createStudent = async (req, res) => {
    try {
        const { name, roll_number, class: className, medium, fees } = req.body;
        if (!name || !roll_number || !className || !medium) {
            return res.status(500).send({
                success: false,
                message:"Please provide all fields"
            })
        }
        const data = db.query(`INSERT INTO students (name, roll_number, class, fees, medium) VALUES (? ,?, ?, ?, ?)`, [name, roll_number, className, fees, medium])
        if (!data) {
            return res.status(404).send({
                success: false,
                message: 'Error in insert query'
            })
        }

        res.status(200).send({
            success: true,
            message: "new student record created successfully",
            
        })
        
    } catch (error) {
        console.log(error);

         res.status(500).send({
            success: false,
            message: "error in Create student record",
            error
        })
    }
};  
 
// update student

const updateStudent = async (req, res) => {
    try {
        const studentId = req.params.id;
        if (!studentId) {
            return res.status(404).send({
                success: false,
                message: "invalid provide student id "
            })
        }
        console.log('request', req.body)
        const { name, roll_number, class: className, medium, fees } = req.body;
        const data = await db.query(
  `UPDATE students SET name=?, roll_number=?, class=?, fees=?, medium=? WHERE id=?`,  [name, roll_number, className, fees, medium, studentId],)
        if (data ===0) {
            return res.status(500).send({
                success: false,
                message: "Error in update data"
            })
        }
        res.status(200).send({
            success: true,
            message: "student record updated successfully"
        })
    } catch (error) {
         console.log(error);

         res.status(500).send({
            success: false,
            message: "error in Update student record",
            error
        })
    }
}

const deleteStudent = async (req, res) => {
    try {
        const studentId = req.params.id;
        if (!studentId) {
              return res.status(404).send({
                success: false,
                message: "invalid provide student id "
            })
        }
        await db.query(`DELETE FROM students WHERE id =?`, [studentId])
        res.status(200).send({
            success: true,
            message: "student deleted successfully"
        })
    } catch (error) {
         console.log(error);

         res.status(500).send({
            success: false,
            message: "error in delete student record",
            error
        })
    }
}



module.exports = {getStudents, getStudentById, createStudent,updateStudent,deleteStudent}