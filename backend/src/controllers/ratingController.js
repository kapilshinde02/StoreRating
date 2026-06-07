const { Rating } = require("../models");

const submitRating = async (req, res) => {
    try {

        const { storeId, rating } = req.body;

        const existingRating =
            await Rating.findOne({
                where: {
                    UserId: req.user.id,
                    StoreId: storeId
                }
            });

        if (existingRating) {
            return res.status(400).json({
                message:
                    "You already rated this store"
            });
        }

        const newRating =
            await Rating.create({
                rating,
                UserId: req.user.id,
                StoreId: storeId
            });

        res.status(201).json({
            message: "Rating Submitted",
            newRating
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};
const updateRating = async (req, res) => {
    try {

        const { rating } = req.body;
        const { id } = req.params;

        const existingRating =
            await Rating.findByPk(id);

        if (!existingRating) {
            return res.status(404).json({
                message: "Rating not found"
            });
        }

        if (
            existingRating.UserId !== req.user.id
        ) {
            return res.status(403).json({
                message: "Not authorized"
            });
        }

        existingRating.rating = rating;

        await existingRating.save();

        res.status(200).json({
            message: "Rating Updated",
            existingRating
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

module.exports = {
    submitRating,
    updateRating
};