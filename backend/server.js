const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Database
const sequelize = require("./src/config/database");
const testConnection = require("./src/config/dbTest");

// Models
require("./src/models/User");
require("./src/models/Store");
require("./src/models/Rating");
require("./src/models");

// Routes
const authRoutes = require("./src/routes/authRoutes");
const authenticate =
    require("./src/middleware/authMiddleware");
const authorize =
    require("./src/middleware/roleMiddleware");
const storeRoutes =
    require("./src/routes/storeRoutes");
const ratingRoutes =
    require("./src/routes/ratingRoutes");
const adminRoutes = require("./src/routes/adminRoutes");
const ownerRoutes =
    require("./src/routes/ownerRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


console.log("authRoutes:", typeof authRoutes);
console.log("storeRoutes:", typeof storeRoutes);
console.log("ratingRoutes:", typeof ratingRoutes);
console.log("adminRoutes:", typeof adminRoutes);
console.log("ownerRoutes:", typeof ownerRoutes);
// Routes
app.use("/api/auth", authRoutes);
app.use("/api/stores", storeRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/owner", ownerRoutes);

// Test Route
app.get("/", (req, res) => {
    res.send("Store Rating API Running");
});
app.get(
    "/profile",
    authenticate,
    (req, res) => {
        res.json({
            message: "Protected Route",
            user: req.user
        });
    }
);
app.get(
    "/admin",
    authenticate,
    authorize("ADMIN"),
    (req, res) => {
        res.json({
            message: "Welcome Admin"
        });
    }
);

const PORT = process.env.PORT || 5000;

// Start Server
const startServer = async () => {
    try {
        // Test MySQL Connection
        await testConnection();

        // Create Tables
        await sequelize.sync({ alter: true });

        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("❌ Server startup error:", error.message);
    }
};

startServer();