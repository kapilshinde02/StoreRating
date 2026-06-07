const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Store = sequelize.define("Store", {

    name: {
        type: DataTypes.STRING,
        allowNull: false
    },

    email: {
        type: DataTypes.STRING,
        unique: true
    },

    address: {
        type: DataTypes.STRING
    },

    ownerId: {
        type: DataTypes.INTEGER,

    }

});

module.exports = Store;