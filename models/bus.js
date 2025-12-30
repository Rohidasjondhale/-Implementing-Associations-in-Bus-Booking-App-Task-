const { DataTypes } = require("sequelize");
const sequelize = require("../utils/db-connection");

const Bus = sequelize.define("Bus", {
    bus_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    total_seats: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    available_seats: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = Bus;
