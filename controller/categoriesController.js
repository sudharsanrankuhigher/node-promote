const db = require("../config/db");
const jwt = require('jsonwebtoken');
const initTable = require('../config/initable/initTable'); // ✅ correct
const createCategories = async (req, res) => {
    try {
        await initTable.initCategoriesTable(); 
        const { name } = req.body;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Image is required"
            });
        }

        const imageUrl = `${req.protocol}://${req.get("host")}/uploads/categories/${req.file.filename}`;

        // 🔍 Check for duplicate category name or image
        const [existing] = await db.query(
            "SELECT * FROM categories WHERE category_name = ? OR image = ?",
            [name, imageUrl]
        );

        if (existing.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Category name or image already exists"
            });
        }

        // Insert category
        await db.query(
            "INSERT INTO categories (category_name, image) VALUES (?, ?)",
            [name, imageUrl]
        );

        res.status(200).json({
            success: true,
            message: "Category created successfully",
            image_url: imageUrl
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Error in create categories",
            error
        });
    }
};


const getCategories = async (req, res) => {
    try {
        await initTable.initCategoriesTable(); 
        const data = await db.query(`SELECT * FROM categories`);
        if (!data) {
            return res.status(404).send({
                success: false,
                message: 'No record found'
            });
        }
          res.status(200).send({
            success: true,
            message: 'Get all categories list',
            totalCategory: data[0].length,
            data: data[0]
        })
    } catch (error) {
           console.log(error);

        res.status(500).json({
            success: false,
            message: "Error in create categories",
            error
        });
    }
}

const updateCategories = async (req, res) => {
    try {
        await initTable.initCategoriesTable(); 
        const categoryId = req.params.id;

        if (!categoryId) {
            return res.status(404).json({
                success: false,
                message: "Invalid category id"
            });
        }

        const { name, status } = req.body;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Image is required"
            });
        }

        const imageUrl = `${req.protocol}://${req.get("host")}/uploads/categories/${req.file.filename}`;

        // 🔍 Check duplicates except current category
        const [duplicateCheck] = await db.query(
            "SELECT * FROM categories WHERE (category_name = ? OR image = ?) AND id != ?",
            [name, imageUrl, categoryId]
        );

        if (duplicateCheck.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Category name or image already exists"
            });
        }

        // Update record
        const [result] = await db.query(
            "UPDATE categories SET category_name=?, image=?, status=? WHERE id=?",
            [name, imageUrl, status, categoryId]
        );

        if (result.affectedRows === 0) {
            return res.status(500).json({
                success: false,
                message: "Category not found or update failed"
            });
        }

        res.status(200).json({
            success: true,
            message: "Category updated successfully",
            data: {
                name,
                image: imageUrl
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Error in update category",
            error
        });
    }
};


const deleteCategory = async (req, res) => {
    try {
        await initTable.initCategoriesTable(); 
          const categoryId = req.params.id;
        if (!categoryId) {
              return res.status(404).send({
                success: false,
                message: "invalid provide category Id "
            })
        }
        await db.query(`DELETE FROM categories WHERE id =?`, [categoryId])
        res.status(200).send({
            success: true,
            message: "category deleted successfully"
        })
    } catch (error) {
           console.log(error);

        res.status(500).json({
            success: false,
            message: "Error in delete category",
            error
        });
    }
} 



module.exports = {createCategories, getCategories, updateCategories, deleteCategory}