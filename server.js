const express = require("express");
const colors = require("colors");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");
const mysqlpool = require("./config/db");
const { initUsersTable, initBannerTable, initCategoriesTable, initSubscriptionTable, initUserSubscriptionTable, initInfluencerTable, initInfluencerSocialTable } = require("./config/initable/initTable");


dotenv.config();

const app = express();

// Initialize DB tables on server start
(async () => {
  await initUsersTable();
  await initBannerTable();
  await initCategoriesTable();
  await initSubscriptionTable();
  await initUserSubscriptionTable();
  await initInfluencerTable();
  await initInfluencerSocialTable();

})();

app.use(morgan("dev"));
app.use(express.json());
app.use(cookieParser());

// Serve images BEFORE any middleware
app.use("/uploads", express.static("uploads"));

// Public routes
app.use("/api/v1/student", require("./routes/studentRoutes"));
app.use("/api/user", require("./routes/userRoutes"));  // login/signup

// Auth middleware
const authMiddleware = require("./middleware/authMiddleware");

// Protected routes
app.use("/api/user", authMiddleware, require("./routes/categoriesRoutes"));
app.use("/api/user", authMiddleware, require("./routes/subscriptionRoutes"));
app.use("/api/user", authMiddleware, require("./routes/userSubscriptionRoutes"));
app.use("/api/user", authMiddleware, require("./routes/userHomeRoutes"));
app.use("/api/user", authMiddleware, require("./routes/bannerRoutes"));
app.use("/api/user", authMiddleware, require("./routes/searchUserRoutes"));

app.get("/test", (req, res) => {
  res.send("<h1>Node.js MySQL App</h1>");
});

const PORT = process.env.DB_PORT || 5000;

mysqlpool
  .query("SELECT 1")
  .then(() => {
    console.log("MySQL DB connected".bgCyan.white);
    app.listen(PORT, () => {
      console.log(`Server running on port: ${PORT}`.bgMagenta.white);
    });
  })
  .catch((error) => console.log(error));
