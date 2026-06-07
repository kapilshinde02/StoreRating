const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Rating = sequelize.define("Rating", {
    rating: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = Rating;