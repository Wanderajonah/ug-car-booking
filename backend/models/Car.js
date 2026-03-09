const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  make: {
    type: String,
    required: [true, 'Car make is required'],
    trim: true
  },
  model: {
    type: String,
    required: [true, 'Car model is required'],
    trim: true
  },
  year: {
    type: Number,
    required: [true, 'Year is required'],
    min: 2015,
    max: new Date().getFullYear() + 1
  },
  type: {
    type: String,
    required: [true, 'Car type is required'],
    enum: ['sedan', 'suv', 'hatchback', 'pickup', 'van', 'luxury', 'compact']
  },
  transmission: {
    type: String,
    enum: ['manual', 'automatic'],
    default: 'manual'
  },
  fuelType: {
    type: String,
    enum: ['petrol', 'diesel', 'hybrid'],
    default: 'petrol'
  },
  seats: {
    type: Number,
    required: true,
    min: 2,
    max: 15
  },
  doors: {
    type: Number,
    default: 4
  },
  pricePerDay: {
    type: Number,
    required: [true, 'Daily price is required'],
    min: 0
  },
  pricePerWeek: {
    type: Number,
    min: 0
  },
  images: [{
    type: String,
    default: []
  }],
  description: {
    type: String,
    trim: true
  },
  features: [{
    type: String,
    default: []
  }],
  availableLocations: [{
    type: String,
    default: ['Kampala', 'Entebbe', 'Jinja', 'Mbarara']
  }],
  isAvailable: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  mileageLimit: {
    type: Number,
    default: 250
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Car', carSchema);
