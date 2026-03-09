require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Car = require('../models/Car');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/uganda-car-rental';

const cars = [
  { make: 'Toyota', model: 'Land Cruiser', year: 2022, type: 'suv', transmission: 'automatic', fuelType: 'diesel', seats: 7, doors: 5, pricePerDay: 450000, pricePerWeek: 2800000, description: 'Rugged SUV perfect for Ugandan roads. Ideal for long trips.', features: ['AC', '4WD', 'Power Steering', 'USB'], availableLocations: ['Kampala', 'Entebbe', 'Jinja', 'Mbarara'], isFeatured: true },
  { make: 'Toyota', model: 'Hilux', year: 2023, type: 'pickup', transmission: 'manual', fuelType: 'diesel', seats: 5, doors: 4, pricePerDay: 380000, pricePerWeek: 2400000, description: 'Reliable pickup for work and travel.', features: ['AC', '4WD', 'Power Steering'], availableLocations: ['Kampala', 'Entebbe', 'Jinja', 'Mbarara', 'Gulu'], isFeatured: true },
  { make: 'Toyota', model: 'Rav4', year: 2022, type: 'suv', transmission: 'automatic', fuelType: 'petrol', seats: 5, doors: 5, pricePerDay: 320000, pricePerWeek: 2000000, description: 'Compact SUV for city and highway travel.', features: ['AC', 'Power Steering', 'USB'], availableLocations: ['Kampala', 'Entebbe', 'Jinja'], isFeatured: true },
  { make: 'Toyota', model: 'Premio', year: 2021, type: 'sedan', transmission: 'automatic', fuelType: 'petrol', seats: 5, doors: 4, pricePerDay: 180000, pricePerWeek: 1100000, description: 'Popular sedan for comfortable city driving.', features: ['AC', 'Power Steering'], availableLocations: ['Kampala', 'Entebbe', 'Jinja', 'Mbarara', 'Gulu', 'Fort Portal', 'Mbale'] },
  { make: 'Toyota', model: 'Fielder', year: 2020, type: 'hatchback', transmission: 'automatic', fuelType: 'petrol', seats: 5, doors: 5, pricePerDay: 150000, pricePerWeek: 900000, description: 'Economical hatchback for daily use.', features: ['AC', 'Power Steering'], availableLocations: ['Kampala', 'Entebbe', 'Jinja', 'Mbarara'] },
  { make: 'Toyota', model: 'Noah', year: 2022, type: 'van', transmission: 'automatic', fuelType: 'petrol', seats: 8, doors: 5, pricePerDay: 280000, pricePerWeek: 1750000, description: 'Spacious family van for group travel.', features: ['AC', 'Power Steering', 'USB'], availableLocations: ['Kampala', 'Entebbe', 'Jinja'], isFeatured: true },
  { make: 'Nissan', model: 'X-Trail', year: 2022, type: 'suv', transmission: 'automatic', fuelType: 'petrol', seats: 5, doors: 5, pricePerDay: 300000, pricePerWeek: 1900000, description: 'Comfortable SUV for family trips.', features: ['AC', '4WD', 'Power Steering'], availableLocations: ['Kampala', 'Entebbe', 'Jinja'] },
  { make: 'Nissan', model: 'Wingroad', year: 2020, type: 'sedan', transmission: 'automatic', fuelType: 'petrol', seats: 5, doors: 4, pricePerDay: 140000, pricePerWeek: 850000, description: 'Affordable sedan for city driving.', features: ['AC', 'Power Steering'], availableLocations: ['Kampala', 'Entebbe', 'Jinja', 'Mbarara'] },
  { make: 'Honda', model: 'CR-V', year: 2022, type: 'suv', transmission: 'automatic', fuelType: 'petrol', seats: 5, doors: 5, pricePerDay: 320000, pricePerWeek: 2000000, description: 'Reliable SUV for all terrains.', features: ['AC', '4WD', 'Power Steering', 'USB'], availableLocations: ['Kampala', 'Entebbe', 'Jinja', 'Mbarara'] },
  { make: 'Honda', model: 'Fit', year: 2021, type: 'hatchback', transmission: 'automatic', fuelType: 'petrol', seats: 5, doors: 5, pricePerDay: 160000, pricePerWeek: 950000, description: 'Compact and fuel-efficient.', features: ['AC', 'Power Steering'], availableLocations: ['Kampala', 'Entebbe', 'Jinja'] },
  { make: 'Nissan', model: 'Caravan', year: 2021, type: 'van', transmission: 'automatic', fuelType: 'petrol', seats: 8, doors: 5, pricePerDay: 260000, pricePerWeek: 1650000, description: 'Van for group travel and tours.', features: ['AC', 'Power Steering'], availableLocations: ['Kampala', 'Entebbe', 'Jinja', 'Mbarara'] },
  { make: 'Toyota', model: 'Prado', year: 2023, type: 'suv', transmission: 'automatic', fuelType: 'diesel', seats: 7, doors: 5, pricePerDay: 420000, pricePerWeek: 2600000, description: 'Luxury SUV for premium travel.', features: ['AC', '4WD', 'Leather', 'USB'], availableLocations: ['Kampala', 'Entebbe', 'Jinja'], isFeatured: true },
  { make: 'Toyota', model: 'Vitz', year: 2020, type: 'compact', transmission: 'automatic', fuelType: 'petrol', seats: 5, doors: 5, pricePerDay: 120000, pricePerWeek: 720000, description: 'Budget-friendly compact car.', features: ['AC', 'Power Steering'], availableLocations: ['Kampala', 'Entebbe', 'Jinja', 'Mbarara', 'Gulu', 'Fort Portal', 'Mbale'] },
  { make: 'Toyota', model: 'Axio', year: 2021, type: 'sedan', transmission: 'automatic', fuelType: 'petrol', seats: 5, doors: 4, pricePerDay: 170000, pricePerWeek: 1050000, description: 'Popular sedan for business and leisure.', features: ['AC', 'Power Steering'], availableLocations: ['Kampala', 'Entebbe', 'Jinja', 'Mbarara'] },
  { make: 'Toyota', model: 'Alphard', year: 2022, type: 'luxury', transmission: 'automatic', fuelType: 'petrol', seats: 7, doors: 5, pricePerDay: 550000, pricePerWeek: 3400000, description: 'Luxury MPV for premium comfort.', features: ['AC', 'Leather', 'Entertainment', 'USB'], availableLocations: ['Kampala', 'Entebbe'], isFeatured: true }
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    await User.deleteMany({});
    await Car.deleteMany({});

    await User.create({
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@ugandacarrental.com',
      password: 'admin123',
      role: 'admin',
      phone: '+256 700 123 456'
    });

    await User.create({
      firstName: 'John',
      lastName: 'Mugisha',
      email: 'john@example.com',
      password: 'user123',
      role: 'user',
      phone: '+256 700 111 222'
    });

    await Car.insertMany(cars);

    console.log('Seed completed successfully!');
    console.log('Admin: admin@ugandacarrental.com / admin123');
    console.log('User: john@example.com / user123');
  } catch (error) {
    console.error('Seed error:', error);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
}

seed();
