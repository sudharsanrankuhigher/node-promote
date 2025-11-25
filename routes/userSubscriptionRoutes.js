const express = require("express");

const upload = require("../middleware/upload");
const authMiddleware = require("../middleware/authMiddleware");
const { createUserSubscription, updateUserSubscriptionStatus } = require("../controller/userSubscriptionController");

const router = express.Router();

//create user subscription
router.post('/create-user-subscription', authMiddleware, createUserSubscription)

//update user subscription (cancel)
router.post('/cancel-user-subscription', authMiddleware, updateUserSubscriptionStatus)



module.exports = router;
