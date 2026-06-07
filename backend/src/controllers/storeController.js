
const { Op } = require("sequelize");
const { Store, Rating } = require("../models");

const createStore = async (req, res) => {
    try {
        const { name, email, address } = req.body;

        const store = await Store.create({
            name,
            email,
            address
        });

        res.status(201).json({
            message: "Store Created Successfully",
            store
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const getAllStores = async (req, res) => {
    try {

        const stores = await Store.findAll({
            include: [{
                model: Rating,
                attributes: ["id", "rating", "UserId"]
            }]
        });

        res.status(200).json(stores);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

const getAverageRating = async (req, res) => {
    try {

        const { id } = req.params;

        const ratings = await Rating.findAll({
            where: {
                StoreId: id
            }
        });

        if (ratings.length === 0) {
            return res.json({
                averageRating: 0
            });
        }

        const total = ratings.reduce(
            (sum, item) => sum + item.rating,
            0
        );

        const average =
            total / ratings.length;

        res.json({
            storeId: id,
            averageRating: Number(
                average.toFixed(1)
            )
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};
const searchStores = async (req, res) => {
    try {

        const { name, address } = req.query;

        const stores = await Store.findAll({
            where: {
                ...(name && {
                    name: {
                        [Op.like]: `%${name}%`
                    }
                }),

                ...(address && {
                    address: {
                        [Op.like]: `%${address}%`
                    }
                })
            },
            include: [{
                model: Rating,
                attributes: ["id", "rating", "UserId"]
            }]
        });

        res.status(200).json(stores);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

module.exports = {
    createStore,
    getAllStores,
    getAverageRating,
    searchStores
};