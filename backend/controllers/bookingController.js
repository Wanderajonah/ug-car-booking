const Booking = require('../models/Booking');
const Car = require('../models/Car');
const User = require('../models/User');
const { sendBookingConfirmation } = require('../utils/email');

const calculateDays = (pickupDate, returnDate) => {
  const start = new Date(pickupDate);
  const end = new Date(returnDate);
  return Math.ceil((end - start) / (1000 * 60 * 60 * 24)) || 1;
};

exports.createBooking = async (req, res) => {
  try {
    const { carId, pickupLocation, dropoffLocation, pickupDate, pickupTime, returnDate, returnTime, paymentMethod, specialRequests } = req.body;

    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ message: 'Car not found.' });
    }
    if (!car.isAvailable) {
      return res.status(400).json({ message: 'Car is not available.' });
    }

    const totalDays = calculateDays(pickupDate, returnDate);
    const totalPrice = totalDays * car.pricePerDay;

    const booking = await Booking.create({
      user: req.user.id,
      car: carId,
      pickupLocation,
      dropoffLocation,
      pickupDate,
      pickupTime,
      returnDate,
      returnTime,
      totalDays,
      totalPrice,
      paymentMethod: paymentMethod || 'mtn-mobile-money',
      specialRequests
    });

    await booking.populate(['car', 'user']);
    await sendBookingConfirmation(booking).catch(() => {});

    res.status(201).json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('car')
      .sort({ createdAt: -1 });
    res.json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate(['car', 'user']);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found.' });
    }
    if (req.user.role !== 'admin' && booking.user._id.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied.' });
    }
    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found.' });
    }
    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied.' });
    }
    if (!['pending', 'confirmed'].includes(booking.status)) {
      return res.status(400).json({ message: 'Cannot cancel this booking.' });
    }
    booking.status = 'cancelled';
    await booking.save();
    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.calculatePrice = async (req, res) => {
  try {
    const { carId, pickupDate, returnDate } = req.query;
    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ message: 'Car not found.' });
    }
    const totalDays = calculateDays(pickupDate, returnDate);
    const totalPrice = totalDays * car.pricePerDay;
    res.json({ success: true, totalDays, totalPrice, pricePerDay: car.pricePerDay });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate(['car', 'user']).sort({ createdAt: -1 });
    res.json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateBookingStatus = async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status, paymentStatus },
      { new: true }
    ).populate(['car', 'user']);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found.' });
    }
    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
