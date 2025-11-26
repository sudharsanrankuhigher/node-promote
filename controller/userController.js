const db = require("../config/db");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const initTable = require('../config/initable/initTable'); // ✅ correct




const registerUser = async (req, res) => {
    try {
                 await initTable.initUsersTable(); 

        const { phone } = req.body;

        if (!phone) {
            return res.status(400).send({
                status: 400,
                message: "Please provide phone number"
            });
        }

        // Generate OTP
        const otp = Math.floor(100000 + Math.random() * 900000); // 6-digit OTP

        // Insert phone + OTP
        await db.query(
            "INSERT INTO users (phone_number, otp) VALUES (?, ?)",
            [phone, otp]
        );

        return res.status(200).send({
            status: 200,
            message: "OTP sent successfully",
            otp, // remove in production
        });

    } catch (error) {
        console.log(error);
        return res.status(500).send({
            status: 500,
            message: "Register error",
            error
        });
    }
};



const verifyOTP = async (req, res) => {
    try {

        const { phone, otp } = req.body;

        const [rows] = await db.query(
            "SELECT * FROM users WHERE phone_number = ? AND otp = ?",
            [phone, otp]
        );

        if (rows.length === 0) {
            return res.status(400).send({
                status: 400,
                message: "Invalid OTP"
            });
        }

        return res.status(200).send({
            status: 200,
            message: "OTP verified, proceed to create password"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).send({
            status: 500,
            message: "OTP verification failed",
            error
        });
    }
};


const createPassword = async (req, res) => {
    try {
        
        const { phone, password } = req.body;

        const hash = await bcrypt.hash(password, 10);

       await db.query(
    "UPDATE users SET password = ? WHERE phone_number = ?",
    [hash, phone]
);

        return res.status(200).send({
            status: 200,
            message: "Password created successfully",
        });

    } catch (error) {
        console.log(error);
        return res.status(500).send({
            status: 500,
            message: "Error creating password",
            error
        });
    }

};



    const login = async (req, res) => {
        try {
                 await initTable.initUsersTable(); 

            const { phone, password } = req.body;

            if (!phone || !password) {
                return res.status(400).json({ status: 400, message: "Provide phone & password" });
            }

            const [rows] = await db.query("SELECT * FROM users WHERE phone_number = ?", [phone]);

            if (rows.length === 0) {
                return res.status(404).json({ status: 404, message: "User not found" });
            }

            const user = rows[0];

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(401).json({ status: 401, message: "Invalid password" });
            }

            // Generate JWT
            const token = jwt.sign(
                { user_id: user.user_id, phone: user.phone_number },
                process.env.JWT_SECRET,
                { expiresIn: '7d' }
            );

            // Set cookie
            res.cookie('token', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'development',
                maxAge: 7*24*60*60*1000,
                sameSite: 'strict',
            });

        //       // 🔹 Fetch user subscriptions with subscription details
        // const [subscriptions] = await db.query(
        //     `SELECT us.id AS user_subscription_id,
        //             us.subscription_id,
        //             us.start_date,
        //             us.end_date,
        //             us.plan_status,
        //             us.updatedAt,
        //             s.plan_name,
        //             s.plan_connections,
        //             s.plan_amount,
        //             s.duration
        //      FROM user_subscription us
        //      JOIN subscription s ON us.subscription_id = s.id
        //      WHERE us.user_id = ?`,
        //     [user.user_id]
        // );

            return res.status(200).json({
                status: 200,
                message: "Login successful",
                token,
                user: {
                    user_id: user.user_id, user_phone: user.phone_number
                    // , subscriptions
                },
            });

        } catch (error) {
            console.log(error);
            return res.status(500).json({ status: 500, message: "Login error", error });
        }
    }


const getUserMe = async (req, res) => {
    try {

                 await initTable.initUsersTable(); 

        
        // req.user is automatically set by authMiddleware from JWT
        const userId = req.user.user_id;
        const [rows] = await db.query(
            "SELECT * FROM users WHERE user_id = ?",
            [userId]
        );
        const [subscriptionPlan] = await db.query(
            "SELECT * FROM user_subscription WHERE user_id = ?",
            [userId]
        );
        const subscriptionId = subscriptionPlan[0].subscription_id;
        const [subscription] = await db.query(
            "SELECT * FROM subscription WHERE id = ?",
            [subscriptionId]
        );
        // const [rows] = await db.query(
        //     "SELECT user_id, name, phone_number FROM users WHERE user_id = ?",
        //     [userId]
        // );
        if (rows.length === 0) {
            return res.status(404).json({ status: 404, message: "User not found" });
        }

        return res.status(200).json({
            status: 200,
            user:
            {
                userId: rows[0].user_id,
                user_phone: rows[0].phone_number,
                user_name: rows[0].name,
                user_mail: rows[0].mail,
                user_state: rows[0].state,
                user_district: rows[0].district,
                user_dob: rows[0].dob,
                user_type: rows[0].user_type,
                user_image: rows[0].image,
                subscriptionPlan: {
                    subscription_plan_id: subscriptionPlan[0].id,
                    plan_name: subscription[0].plan_name,
                    start_date: subscriptionPlan[0].start_date,
                    end_date: subscriptionPlan[0].end_date,
                    duration: subscriptionPlan[0].duration,  
                    connections: subscription[0].plan_connections,  
                }

                    
                 }
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ status: 500, message: "Get user error", error });
    }
};

        function convertToMysqlDate(dateStr) {
    const [day, month, year] = dateStr.split('/');
    return `${year}-${month}-${day}`; 
}

const aboutUser = async (req, res) => {
    try {

                 await initTable.initUsersTable(); 

        const userId = req.user.user_id;

         if (!userId) {
            return res.status(404).send({
                success: false,
                message: "invalid user "
            })
        }
        console.log('request', req.body)
        const { name, mail, state, district, dob, select_type } = req.body;

                const mysqlDob = convertToMysqlDate(dob);

        const data = await db.query(`UPDATE users SET name=?, mail=?, state=?, district=?, dob=?, user_type=? WHERE user_id=?`, [name, mail, state, district, mysqlDob, select_type, userId]);
        if (data === 0) {
              return res.status(500).send({
                success: false,
                message: "Error in User data"
            })
        }

        res.status(200).send({
            status: 200,
            message:"profile details created"
        })
    } catch (error) {
         console.log(error);
        return res.status(500).json({ status: 500, message: "about user is invalid", error });
    }
}


module.exports = {registerUser, verifyOTP, createPassword, login, getUserMe, aboutUser}