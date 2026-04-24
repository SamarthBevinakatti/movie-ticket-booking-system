const Booking = require('../models/Booking');
const Show = require('../models/Show');

exports.bookSeats = async (req, res) => {
    try {
        const { showId, seats, totalAmount } = req.body;
        const userId = req.user.id;

        const show = await Show.findById(showId);
        if (!show) return res.status(404).json({ message: 'Show not found' });

        // Check for double booking
        const alreadyBooked = seats.some(seat => show.seatsBooked.includes(seat));
        if (alreadyBooked) {
            return res.status(400).json({ message: 'One or more seats are already booked' });
        }

        // Create booking
        const booking = new Booking({ userId, showId, seats, totalAmount });
        await booking.save();

        // Update show with booked seats
        show.seatsBooked.push(...seats);
        await show.save();

        res.status(201).json(booking);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.user.id })
            .populate({
                path: 'showId',
                populate: [{ path: 'movieId' }, { path: 'theatreId' }]
            });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().populate('userId').populate('showId');
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
