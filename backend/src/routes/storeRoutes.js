const express = require("express");
const router = express.Router();

const authenticate =
    require("../middleware/authMiddleware");

const authorize =
    require("../middleware/roleMiddleware");

const {
    createStore,
    getAllStores,
    getAverageRating,
    searchStores
} = require("../controllers/storeController");

// Create Store (Admin Only)
router.post(
    "/",
    authenticate,
    authorize("ADMIN"),
    createStore
);

// DEBUG ROUTE
router.get(
    "/search",
    authenticate,
    searchStores
);

// Get All Stores
router.get(
    "/",
    authenticate,
    getAllStores
);

// Average Rating
router.get(
    "/:id/average-rating",
    authenticate,
    getAverageRating
);

module.exports = router;