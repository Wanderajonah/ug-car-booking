const express = require('express');
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
  calculatePrice,
  getAllBookings,
  updateBookingStatus
} = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/auth');

router.post('/', protect, createBooking);
router.get('/calculate', calculatePrice);
router.get('/my', protect, getMyBookings);
router.get('/admin/all', protect, admin, getAllBookings);
router.put('/admin/:id', protect, admin, updateBookingStatus);
router.get('/:id', protect, getBookingById);
router.put('/:id/cancel', protect, cancelBooking);

module.exports = router;
