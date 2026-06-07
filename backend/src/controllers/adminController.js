const { User, Store, Rating } = require("../models");


const getDashboard = async (req, res) => {
    try {

        const totalUsers =
            await User.count();

        const totalStores =
            await Store.count();

        const totalRatings =
            await Rating.count();

        res.status(200).json({
            totalUsers,
            totalStores,
            totalRatings
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};


const getAllUsers = async (req, res) => {
    try {

        const users = await User.findAll({
            attributes: [
                "id",
                "name",
                "email",
                "address",
                "role"
            ]
        });

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};
const bcrypt = require("bcryptjs");

const addUser = async (req, res) => {

    const {
        name,
        email,
        password,
        address,
        role
    } = req.body;

    const hashedPassword =
        await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        address,
        role
    });

    res.status(201).json(user);
};
const getAllStores = async (req, res) => {

    const stores = await Store.findAll({
        include: [
            {
                model: Rating,
                attributes: ["rating"]
            }
        ]
    });

    res.json(stores);
};

module.exports = {
    getDashboard,
    getAllUsers,
    addUser,
    getAllStores
};