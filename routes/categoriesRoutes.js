const express = require("express");
const { 
  getCategories, 
  createCategories, 
  updateCategories, 
  deleteCategory 
} = require("../controller/categoriesController");

const upload = require("../middleware/upload");

const router = express.Router();

// No authMiddleware here (already added in server.js)

// Create category
router.post("/create-category", upload.single("image"), createCategories);

// Update category
router.put("/update-category/:id", upload.single("image"), updateCategories);

// Get all categories
router.get("/getall-category", getCategories);

// Delete category
router.delete("/delete-category/:id", deleteCategory);

module.exports = router;
