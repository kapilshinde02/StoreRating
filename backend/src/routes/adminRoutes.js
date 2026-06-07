const express = require("express");
const router = express.Router();

const authenticate =
    require("../middleware/authMiddleware");

const authorize =
    require("../middleware/roleMiddleware");

const {
    getDashboard,
    getAllUsers,
    addUser,
    getAllStores
} = require("../controllers/adminController");

router.get(
    "/dashboard",
    authenticate,
    authorize("ADMIN"),
    getDashboard
);
router.get(
    "/users",
    authenticate,
    authorize("ADMIN"),
    getAllUsers
);
router.post(
    "/users",
    authenticate,
    authorize("ADMIN"),
    addUser
);
router.get(
    "/stores",
    authenticate,
    authorize("ADMIN"),
    getAllStores
);

module.exports = router;