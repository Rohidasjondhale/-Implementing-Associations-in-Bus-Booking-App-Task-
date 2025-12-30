const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const busController = require("../controllers/busController");
const bookingController = require("../controllers/bookingController");

router.post("/users", userController.addUser);
router.get("/users", userController.getUsers);

router.post("/buses", busController.addBus);
router.get("/buses/available/:seats", busController.getAvailableBuses);

router.post("/bookings", bookingController.addBooking);
router.get("/users/:id/bookings", bookingController.getUserBookings);
router.get("/buses/:id/bookings", bookingController.getBusBookings);

module.exports = router;
