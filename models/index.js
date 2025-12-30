const User = require("./user");
const Bus = require("./bus");
const Booking = require("./booking");

// One-to-Many
User.hasMany(Booking);
Booking.belongsTo(User);

// One-to-Many:
Bus.hasMany(Booking);
Booking.belongsTo(Bus);

module.exports = {
    User,
    Bus,
    Booking
};
