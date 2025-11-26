const db = require("../config/db");
const toMysqlDate = require("../helper/helperFunction");
const initTable = require('../config/initable/initTable'); // ✅ correct



//create subscription
const createUserSubscription = async (req, res) => {
    try {
                         await initTable.initUserSubscriptionTable(); 
        
        const userId = req.user.user_id;   // from token
        const { subscriptionId } = req.body;

        if (!subscriptionId) {
            return res.status(400).send({
                success: false,
                message: "Please provide subscription id"
            });
        }

        // 1️⃣ Fetch subscription plan details
        const [plan] = await db.query(
            `SELECT * FROM subscription WHERE id = ?`,
            [subscriptionId]
        );

        if (plan.length === 0) {
            return res.status(404).send({
                success: false,
                message: "Subscription plan not found"
            });
        }

        const duration = plan[0].duration;        
        const planAmount = plan[0].plan_amount;   

        // 2️⃣ Create start_date = today
        const startDate = new Date();

        // 3️⃣ Create end_date = start_date + duration
        const endDate = new Date(startDate);
        endDate.setMonth(endDate.getMonth() + duration); // <--- CORRECTED LINE; // add days

        // Convert to MySQL datetime format
        const startDateFormatted = toMysqlDate(startDate);
        const endDateFormatted = toMysqlDate(endDate);
        const createdAt = toMysqlDate(new Date());
        const updatedAt = toMysqlDate(new Date());
        const planStatus = 1;

        // 4️⃣ Insert into user_subscription table
        await db.query(
            `INSERT INTO user_subscription 
            (subscription_id, user_id, start_date, end_date, createdAt, updatedAt, plan_status) 
            VALUES (?, ?, ?, ?, ?, ?,?)`,
            [
                subscriptionId,
                userId,
                startDateFormatted,
                endDateFormatted,
                createdAt,
                updatedAt,
                planStatus
            ]
        );

        res.status(200).send({
            success: true,
            message: "Subscription activated successfully",
            subscription_info: {
                // subscriptionId,
                userId,
                start_date: startDateFormatted,
                end_date: endDateFormatted,
                duration,
                plan,

            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in creating subscription record",
            error
        });
    }
};


//update user subscription (cancel)
const updateUserSubscriptionStatus = async (req, res) => {
                         await initTable.initUserSubscriptionTable(); 

    try {
        const userId = req.user.user_id; 
        const { plan_status,userSubscriptionId } = req.body; 

        if (!userSubscriptionId) {
            return res.status(400).json({
                success: false,
                message: "Please provide user_subscription id"
            });
        }

        // Default status = 0 if not provided
        const statusToUpdate = plan_status === 'cancel' ? 0 : null;
        const updatedAt = toMysqlDate(new Date());

        // Update plan_status
        const [result] = await db.query(
            `UPDATE user_subscription 
             SET plan_status = ?, updatedAt = ? 
             WHERE id = ?`,
            [statusToUpdate, updatedAt, userSubscriptionId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "User subscription record not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User subscription cancelled successfully",
            data: {
                id: userSubscriptionId,
                plan_status: statusToUpdate
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Error updating user subscription status",
            error
        });
    }
};



module.exports = {createUserSubscription, updateUserSubscriptionStatus}
