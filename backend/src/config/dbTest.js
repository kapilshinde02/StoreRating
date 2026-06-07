const sequelize = require("./database");

const testConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log("MySQL Connected Successfully");
    } catch (error) {
        console.error("Database Connection Failed:", error.message);
    }
};

module.exports = testConnection;