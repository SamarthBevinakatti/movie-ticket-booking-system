const express = require('express');
const router = express.Router();
const { bookSeats, getUserBookings, getAllBookings } = require('../controllers/bookingController');
const { auth, adminAuth } = require('../middleware/auth');

router.post('/', auth, bookSeats);
router.get('/user', auth, getUserBookings);
router.get('/all', adminAuth, getAllBookings);

module.exports = router;
