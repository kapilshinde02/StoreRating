const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const { getOwnerDashboard } = require("../controllers/storeOwnerController");

// Get Store Owner Dashboard stats and ratings
router.get(
    "/dashboard",
    authenticate,
    authorize("STORE_OWNER"),
    getOwnerDashboard
);

module.exports = router;
