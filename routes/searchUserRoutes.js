const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const { getInfluencers } = require("../controller/searchUserController");

const router = express.Router();


router.post("/search", authMiddleware, getInfluencers);

module.exports = router;