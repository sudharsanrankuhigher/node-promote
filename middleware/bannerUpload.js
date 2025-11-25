const multer = require("multer");
const fs = require("fs");
const path = require("path");

// Banner upload path
const bannerUploadPath = path.join(__dirname, "..", "uploads", "banner");

// Create folder if it doesn't exist
if (!fs.existsSync(bannerUploadPath)) {
    fs.mkdirSync(bannerUploadPath, { recursive: true });
}

const bannerStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, bannerUploadPath);
    },
    filename: (req, file, cb) => {
        const ext = file.originalname.split(".").pop();
        cb(null, Date.now() + "." + ext);
    }
});

const uploadBanner = multer({ storage: bannerStorage });

module.exports = uploadBanner;
