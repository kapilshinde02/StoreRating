const express = require("express");
const router = express.Router();

const authenticate =
    require("../middleware/authMiddleware");

const {
    submitRating,
    updateRating
} = require("../controllers/ratingController");

router.post(
    "/",
    authenticate,
    submitRating
);
router.put(
    "/:id",
    authenticate,
    updateRating
);

module.exports = router;