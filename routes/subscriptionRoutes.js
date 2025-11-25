const express = require("express");
const authMiddleware = require('../middleware/authMiddleware');
const { createSubscription, updateSubscription, getSubscrption, deleteSubscription } = require("../controller/subscriptionController");


//router object

const router = express.Router();


//create subscription
router.post('/create-subscription', createSubscription)

//update subscription
router.put('/update-subscription=:id', updateSubscription)

//get all subscription
router.get('/getall-subscription', getSubscrption)

//delete subscription
router.delete('/delete-subscription=:id', deleteSubscription)




module.exports = router