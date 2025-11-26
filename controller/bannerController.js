const db = require("../config/db");
const jwt = require('jsonwebtoken');
const toMysqlDate = require("../helper/helperFunction");
const initTable = require('../config/initable/initTable'); // ✅ correct



const createbanner = async (req, res) => {
    try {

       await initTable.initBannerTable();


        const { name } = req.body;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Image is required"
            });
        }

        const imageUrl = `${req.protocol}://${req.get("host")}/uploads/banner/${req.file.filename}`;

        // Duplicate check
        const [existing] = await db.query(
            "SELECT * FROM banner WHERE name = ? OR image = ?",
            [name, imageUrl]
        );

        if (existing.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Banner name or image already exists"
            });
        }

          const createdAt = toMysqlDate(new Date());
        const updatedAt = toMysqlDate(new Date());

        // Insert banner
        await db.query(
            `INSERT INTO banner (name, image, createdAt, updatedAt) 
             VALUES (?, ?, ?, ?)`,
            [name, imageUrl, createdAt, updatedAt]
        );

        res.status(200).json({
            success: true,
            message: "Banner created successfully",
            image_url: imageUrl
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Error in create banner",
            error
        });
    }
};

const getbanner = async (req, res) => {
    try {
       await initTable.initBannerTable();

        const [data] = await db.query(`SELECT * FROM banner ORDER BY id DESC`);

        res.status(200).send({
            success: true,
            message: 'Get all banner list',
            totalbanner: data.length,
            data
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Error in get banner",
            error
        });
    }
};

const updatebanner = async (req, res) => {
    try {
       await initTable.initBannerTable();

        const bannerId = req.params.id;

        if (!bannerId) {
            return res.status(404).json({
                success: false,
                message: "Invalid banner id"
            });
        }

        const { name, status } = req.body;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Image is required"
            });
        }

        const updatedAt = toMysqlDate(new Date());


        const imageUrl = `${req.protocol}://${req.get("host")}/uploads/banner/${req.file.filename}`;

        // Duplicate check except current row
        const [duplicateCheck] = await db.query(
            "SELECT * FROM banner WHERE (name = ? OR image = ?) AND id != ?",
            [name, imageUrl, bannerId,]
        );

        if (duplicateCheck.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Banner name or image already exists"
            });
        }

        // FIXED QUERY
        const [result] = await db.query(
            `UPDATE banner 
             SET name = ?, image = ?, status = ?, updatedAt = ? 
             WHERE id = ?`,
            [name, imageUrl, status, bannerId, updatedAt]
        );

        if (result.affectedRows === 0) {
            return res.status(500).json({
                success: false,
                message: "Banner not found or update failed"
            });
        }

        res.status(200).json({
            success: true,
            message: "Banner updated successfully",
            data: { name, image: imageUrl }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Error in update banner",
            error
        });
    }
};



const deletebanner = async (req, res) => {
    try {
       await initTable.initBannerTable();

          const bannerId = req.params.id;
        if (!bannerId) {
              return res.status(404).send({
                success: false,
                message: "invalid provide banner Id "
            })
        }
        await db.query(`DELETE FROM banner WHERE id =?`, [bannerId])
        res.status(200).send({
            success: true,
            message: "banner deleted successfully"
        })
    } catch (error) {
           console.log(error);

        res.status(500).json({
            success: false,
            message: "Error in delete banner",
            error
        });
    }
} 



module.exports = {createbanner, getbanner, updatebanner, deletebanner}