const mysql = require("mysql2/promise");
const dotenv = require("dotenv");


dotenv.config({ path: './.env' });

const mysqlpool = mysql.createPool({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE,

});

module.exports = mysqlpool;

// const mysql = require("mysql2/promise");
// const dotenv = require("dotenv");
// dotenv.config({ path: './.env' });
// const fs = require("fs");




// const db = mysql.createPool({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
//   port: process.env.DB_PORT,
//   ssl: {
//     // rejectUnauthorized: true
//     ca: fs.readFileSync(__dirname + '/../certs/ca.pem')
//   }
// });

// module.exports = db;
