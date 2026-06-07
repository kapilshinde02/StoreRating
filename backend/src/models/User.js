const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define("User", {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },

    email: {
        type: DataTypes.STRING,
        unique: true,
    },

    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },

    address: {
        type: DataTypes.STRING,
    },

    role: {
        type: DataTypes.ENUM(
            "ADMIN",
            "USER",
            "STORE_OWNER"
        ),
        defaultValue: "USER",
    },
});

module.exports = User;