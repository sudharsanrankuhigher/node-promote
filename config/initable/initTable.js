// helpers/tableInit.js

const db = require("../db"); // adjust path to your DB connection
const checkDatabaseConnection = require("../../utils/dbCheck");


const initBannerTable = async () => {
    try {
                 const connected = await checkDatabaseConnection();
        if (!connected) throw new Error("Cannot create table: DB not connected");

        await db.query(`
            CREATE TABLE IF NOT EXISTS banner (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                image VARCHAR(500) NOT NULL,
                status TINYINT DEFAULT 1,
                createdAt DATETIME,
                updatedAt DATETIME
            )
        `);

        console.log("✔ banner table ready");
    } catch (error) {
        console.log("❌ Error creating banner table", error);
    }
};

const initCategoriesTable = async () => {
    try {
                   const connected = await checkDatabaseConnection();
        if (!connected) throw new Error("Cannot create table: DB not connected");
        await db.query(`
            CREATE TABLE IF NOT EXISTS categories (
                id INT AUTO_INCREMENT PRIMARY KEY,
                category_name VARCHAR(100) NOT NULL,
                image VARCHAR(500) NOT NULL,
                status TINYINT DEFAULT 1,
                createdAt DATE DEFAULT (CURRENT_DATE),
                updatedAt DATE DEFAULT (CURRENT_DATE)
            )
        `);

        console.log("✔ categories table ready");
    } catch (error) {
        console.log("❌ Error creating categories table", error);
    }
};


const initSubscriptionTable = async () => {
    try {
                  const connected = await checkDatabaseConnection();
        if (!connected) throw new Error("Cannot create table: DB not connected");
        await db.query(`
            CREATE TABLE IF NOT EXISTS subscription (
                id INT AUTO_INCREMENT PRIMARY KEY,
                plan_name VARCHAR(100) NOT NULL,
                plan_amount INT NOT NULL,
                plan_connections INT NOT NULL,
                duration INT NOT NULL,
                createdAt DATE NOT NULL,
                updatedAt DATE NOT NULL
            )
        `);

        console.log("✔ subscription table ready");
    } catch (error) {
        console.log("❌ Error creating subscription table", error);
    }
};

// /${process.env.DBDB_NAME}.
const initUsersTable = async () => {
    try {
                  const connected = await checkDatabaseConnection();
        if (!connected) throw new Error("Cannot create table: DB not connected");

        await db.query(`
            CREATE TABLE IF NOT EXISTS users (
                user_id INT AUTO_INCREMENT PRIMARY KEY,
                phone_number VARCHAR(15),
                mail VARCHAR(450),
                state VARCHAR(450),
                district VARCHAR(450),
                dob DATETIME,
                user_type VARCHAR(450),
                password VARCHAR(450),
                image VARCHAR(450),
                name VARCHAR(100),
                otp VARCHAR(6) NOT NULL
            )
        `);

        console.log("✔ users table ready");
    } catch (error) {
        console.log("❌ Error creating users table:", error);
    }
};



const initUserSubscriptionTable = async () => {
    try {
                  const connected = await checkDatabaseConnection();
        if (!connected) throw new Error("Cannot create table: DB not connected");
        await db.query(`
            CREATE TABLE IF NOT EXISTS user_subscription (
                id INT AUTO_INCREMENT PRIMARY KEY,
                subscription_id BIGINT,
                user_id BIGINT,
                start_date DATE,
                end_date DATE,
                createdAt DATE,
                updatedAt DATE,
                plan_status TINYINT(1)
            )
        `);

        console.log("✔ user_subscription table ready");
    } catch (error) {
        console.log("❌ Error creating user_subscription table:", error);
    }
};
const initInfluencerTable = async () => {
    try {
        const connected = await checkDatabaseConnection();
        if (!connected) throw new Error("Cannot create table: DB not connected");

        await db.query(`
            CREATE TABLE IF NOT EXISTS influencer_table (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(250) NOT NULL,
                image VARCHAR(450),
                city VARCHAR(100),
                state VARCHAR(100),
                latitude VARCHAR(155),
                longitude VARCHAR(155),
                phone BIGINT(20),
                alternative_phone BIGINT(20),
                email VARCHAR(155),
                createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);

        console.log("✔ influencer_table ready");
    } catch (error) {
        console.error("❌ Error creating influencer_table:", error);
    }
};

const initInfluencerSocialTable = async () => {
    try {
        const connected = await checkDatabaseConnection();
        if (!connected) throw new Error("Cannot create table: DB not connected");

        await db.query(`
            CREATE TABLE IF NOT EXISTS influencer_social (
                id INT AUTO_INCREMENT PRIMARY KEY,
                influencer_id INT NOT NULL,
                instagram_subscription BIGINT DEFAULT 0,
                youtube_subscription BIGINT DEFAULT 0,
                facebook_subscription BIGINT DEFAULT 0,
                views BIGINT DEFAULT 0,
                service_id JSON,
                createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);

        console.log("✔ influencer_social table ready");
    } catch (error) {
        console.error("❌ Error creating influencer_social table:", error);
    }
};




module.exports = { initBannerTable,initCategoriesTable, initSubscriptionTable,initUsersTable, initUserSubscriptionTable, initInfluencerTable, initInfluencerSocialTable };
