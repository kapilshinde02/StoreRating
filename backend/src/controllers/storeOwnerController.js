const { Store, Rating, User } =
    require("../models");

const getOwnerDashboard =
    async (req, res) => {

        try {

            const store =
                await Store.findOne({
                    where: {
                        ownerId: req.user.id
                    }
                });

            if (!store) {
                return res.status(404).json({
                    message:
                        "No store assigned"
                });
            }

            const ratings =
                await Rating.findAll({
                    where: {
                        StoreId: store.id
                    },
                    include: [
                        {
                            model: User,
                            attributes: [
                                "id",
                                "name",
                                "email"
                            ]
                        }
                    ]
                });

            const average =
                ratings.length
                    ? ratings.reduce(
                        (sum, r) =>
                            sum + r.rating,
                        0
                    ) / ratings.length
                    : 0;

            res.json({
                storeName: store.name,
                averageRating:
                    average.toFixed(1),
                ratings
            });

        } catch (error) {

            res.status(500).json({
                error: error.message
            });

        }
    };

module.exports = {
    getOwnerDashboard
};