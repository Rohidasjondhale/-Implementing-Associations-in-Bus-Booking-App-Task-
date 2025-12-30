const { Bus } = require("../models");
const { Op } = require("sequelize");

const addBus = async (req, res) => {
    try {
        const { bus_name, total_seats, available_seats } = req.body;
        const bus = await Bus.create({ bus_name, total_seats, available_seats });
        res.status(201).json(bus);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getAvailableBuses = async (req, res) => {
    try {
        const seats = Number(req.params.seats);
        const buses = await Bus.findAll({
            where: {
                available_seats: { [Op.gt]: seats }
            }
        });
        res.status(200).json(buses);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    addBus,
    getAvailableBuses
};
