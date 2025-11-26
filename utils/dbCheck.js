const db = require("../config/db");

const checkDatabaseConnection = async () => {
    try {
        const [result] = await db.query("SELECT DATABASE() AS db");
        const currentDb = result[0].db;

        if (currentDb) {
            console.log(`📌 Connected to database: ${currentDb}`);
        } else {
            console.log("❌ No database selected");
        }
    } catch (error) {
        console.log("❌ Database connection error:", error);
    }
};

module.exports = checkDatabaseConnection;
