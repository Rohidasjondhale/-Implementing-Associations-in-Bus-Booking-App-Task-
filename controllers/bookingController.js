const { User, Bus, Booking } = require("../models");

const addBooking = async (req, res) => {
    try {
        const { userId, busId, seatNumber } = req.body;

        const user = await User.findByPk(userId);
        const bus = await Bus.findByPk(busId);

        if (!user || !bus) {
            return res.status(404).json({ message: "User or Bus not found" });
        }

        const booking = await user.createBooking({
            seatNumber,
            BusId: bus.id
        });

        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getUserBookings = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            include: {
                model: Booking,
                include: { model: Bus, attributes: ["bus_name"] }
            }
        });

        if (!user) return res.status(404).send("User not found");
        res.json(user.Bookings);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getBusBookings = async (req, res) => {
    try {
        const bus = await Bus.findByPk(req.params.id, {
            include: {
                model: Booking,
                include: { model: User, attributes: ["name", "email"] }
            }
        });

        if (!bus) return res.status(404).send("Bus not found");
        res.json(bus.Bookings);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    addBooking,
    getUserBookings,
    getBusBookings
};
