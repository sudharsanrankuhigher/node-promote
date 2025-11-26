const db = require("../config/db");
const jwt = require('jsonwebtoken');
const formatDateToMysql = require("../helper/helperFunction");
const initTable = require('../config/initable/initTable'); // ✅ correct




//create subscription
const createSubscription = async (req, res) => {
    try {
         await initTable.initSubscriptionTable(); 
        const { planName, planConnections, planAmount, duration } = req.body;

        if (!planName || !planAmount || !planConnections || !duration) {
            return res.status(400).send({
                success: false,
                message: "Please provide all fields"
            });
        }

        const createdAt = formatDateToMysql(new Date());
        const updatedAt = formatDateToMysql(new Date());

        await db.query(
            `INSERT INTO subscription 
            (plan_name, plan_connections, plan_amount, duration, createdAt, updatedAt)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [planName, planConnections, planAmount, duration, createdAt, updatedAt]
        );

        res.status(200).send({
            success: true,
            message: "New subscription record created successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(500).send({
            success: false,
            message: "Error in create subscription record",
            error
        });
    }
};

// UPDATE SUBSCRIPTION
const updateSubscription = async (req, res) => {
    try {
         await initTable.initSubscriptionTable(); 

        const subscriptionId = req.params.id;

        if (!subscriptionId) {
            return res.status(400).json({
                success: false,
                message: "Invalid subscription ID",
            });
        }

        const { planName, planConnections, planAmount, duration } = req.body;

        let fields = [];
        let values = [];

        if (planName) {
            fields.push("plan_name = ?");
            values.push(planName);
        }

        if (planConnections) {
            fields.push("plan_connections = ?");
            values.push(planConnections);
        }

        if (planAmount) {
            fields.push("plan_amount = ?");
            values.push(planAmount);
        }

        if (duration) {
            fields.push("duration = ?");
            values.push(duration);
        }

        const updatedAt = formatDateToMysql(new Date());
        fields.push("updatedAt = ?");
        values.push(updatedAt);

        // If nothing to update
        if (fields.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No fields provided to update",
            });
        }

        values.push(subscriptionId);

        const sql = `UPDATE subscription SET ${fields.join(", ")} WHERE id = ?`;

        const [result] = await db.query(sql, values);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Subscription not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Subscription updated successfully",
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Error updating subscription",
            error,
        });
    }
};



//Get all subscription lsit
const getSubscrption = async (req, res) => { 
    try {
         await initTable.initSubscriptionTable(); 

        const data = await db.query('SELECT * FROM subscription')
        if (!data) {
            return res.status(404).send({
                success: false,
                message: 'No record found'
            });
        }
        res.status(200).send({
            success: true,
            message: 'GET all subscription list',
            totalSubscription: data[0].length,
            data: data[0]
        })
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'Error in get all subscription list api',
            error
        })
    }
}


const deleteSubscription = async (req, res) => {
    try {
         await initTable.initSubscriptionTable(); 

        const subscriptionId = req.params.id;
        if (!subscriptionId) {
              return res.status(404).send({
                success: false,
                message: "invalid provide subscription id "
            })
        }
        await db.query(`DELETE FROM subscription WHERE id =?`, [subscriptionId])
        res.status(200).send({
            success: true,
            message: "subscription deleted successfully"
        })
    } catch (error) {
         console.log(error);

         res.status(500).send({
            success: false,
            message: "error in delete subscription record",
            error
        })
    }
}

module.exports = {createSubscription, updateSubscription, deleteSubscription, getSubscrption}