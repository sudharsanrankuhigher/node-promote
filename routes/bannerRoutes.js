const express = require("express");
const bannerUploadPath = require("../middleware/bannerUpload");
const { createbanner, updatebanner, getbanner, deletebanner } = require("../controller/bannerController");

const router = express.Router();

// No authMiddleware here (already added in server.js)

// Create banner
router.post("/create-banner", bannerUploadPath.single("image"), createbanner);

// Update banner
router.put("/update-banner/:id", bannerUploadPath.single("image"), updatebanner);

// Get all categories
router.get("/getall-banner", getbanner);

// Delete banner
router.delete("/delete-banner/:id", deletebanner);

module.exports = router;
