const Car = require('../models/Car');

exports.getCars = async (req, res) => {
  try {
    const { make, model, type, minPrice, maxPrice, transmission, location, featured } = req.query;
    let query = { isAvailable: true };

    if (make) query.make = new RegExp(make, 'i');
    if (model) query.model = new RegExp(model, 'i');
    if (type) query.type = type;
    if (transmission) query.transmission = transmission;
    if (featured === 'true') query.isFeatured = true;
    if (minPrice || maxPrice) {
      query.pricePerDay = {};
      if (minPrice) query.pricePerDay.$gte = Number(minPrice);
      if (maxPrice) query.pricePerDay.$lte = Number(maxPrice);
    }
    if (location) query.availableLocations = location;

    const cars = await Car.find(query).sort({ isFeatured: -1, pricePerDay: 1 });
    res.json({ success: true, count: cars.length, cars });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Car not found.' });
    }
    res.json({ success: true, car });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createCar = async (req, res) => {
  try {
    const car = await Car.create(req.body);
    res.status(201).json({ success: true, car });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!car) {
      return res.status(404).json({ message: 'Car not found.' });
    }
    res.json({ success: true, car });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Car not found.' });
    }
    res.json({ success: true, message: 'Car deleted.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMakesAndTypes = async (req, res) => {
  try {
    const makes = await Car.distinct('make');
    const types = await Car.distinct('type');
    res.json({ success: true, makes, types });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
