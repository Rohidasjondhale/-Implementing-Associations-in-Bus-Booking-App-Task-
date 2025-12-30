const { DataTypes } = require("sequelize");
const sequelize = require("../utils/db-connection");

const Booking = sequelize.define("Booking", {
    seatNumber: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = Booking;
