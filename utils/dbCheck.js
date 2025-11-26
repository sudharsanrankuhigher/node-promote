const db = require("../config/db");

const checkDatabaseConnection = async () => {
    try {
        const [result] = await db.query("SELECT DATABASE() AS db");
        const currentDb = result[0].db;

        if (currentDb) {
            console.log(`📌 Connected to database: ${currentDb}`);
            return true; // optional: return true if connected
        } else {
            console.error("❌ No database selected! Check DB_NAME in .env");
            return false;
        }
    } catch (error) {
        console.error("❌ Database connection error:", error);
        return false;
    }
};

module.exports = checkDatabaseConnection;
