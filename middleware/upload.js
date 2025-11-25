const multer = require("multer");
const fs = require("fs");
const path = require("path");

// Path where images will be stored
const uploadPath = path.join(__dirname, "..", "uploads", "categories");

// Create folder if missing
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        const ext = file.originalname.split(".").pop();
        cb(null, Date.now() + "." + ext);
    }
});

const upload = multer({ storage });

module.exports = upload;
