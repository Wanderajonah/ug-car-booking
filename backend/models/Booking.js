const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  car: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Car',
    required: true
  },
  pickupLocation: {
    type: String,
    required: [true, 'Pickup location is required'],
    enum: ['Kampala', 'Entebbe', 'Jinja', 'Mbarara', 'Gulu', 'Fort Portal', 'Mbale', 'Entebbe Airport', 'Kampala City Centre']
  },
  dropoffLocation: {
    type: String,
    required: [true, 'Dropoff location is required'],
    enum: ['Kampala', 'Entebbe', 'Jinja', 'Mbarara', 'Gulu', 'Fort Portal', 'Mbale', 'Entebbe Airport', 'Kampala City Centre']
  },
  pickupDate: {
    type: Date,
    required: true
  },
  pickupTime: {
    type: String,
    required: true
  },
  returnDate: {
    type: Date,
    required: true
  },
  returnTime: {
    type: String,
    required: true
  },
  totalDays: {
    type: Number,
    required: true,
    min: 1
  },
  totalPrice: {
    type: Number,
    required: true,
    min: 0
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    enum: ['mtn-mobile-money', 'airtel-money', 'bank-card', 'cash'],
    default: 'mtn-mobile-money'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded'],
    default: 'pending'
  },
  bookingReference: {
    type: String,
    unique: true,
    sparse: true
  },
  specialRequests: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

bookingSchema.pre('save', async function(next) {
  if (!this.bookingReference) {
    this.bookingReference = 'UCR-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substr(2, 6).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
