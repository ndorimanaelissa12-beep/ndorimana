import Vehicle from '../models/Vehicle.js';

export const getVehicles = async (req, res, next) => {
  try {
    const vehicles = await Vehicle.find().populate('customer', 'name phone email');
    res.json(vehicles);
  } catch (error) {
    next(error);
  }
};

export const getVehicleById = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id).populate('customer', 'name phone email');
    if (!vehicle) {
      res.status(404);
      throw new Error('Vehicle not found');
    }
    res.json(vehicle);
  } catch (error) {
    next(error);
  }
};

export const createVehicle = async (req, res, next) => {
  try {
    const vehicle = new Vehicle(req.body);
    const createdVehicle = await vehicle.save();
    res.status(201).json(createdVehicle);
  } catch (error) {
    next(error);
  }
};

export const updateVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!vehicle) {
      res.status(404);
      throw new Error('Vehicle not found');
    }
    res.json(vehicle);
  } catch (error) {
    next(error);
  }
};

export const deleteVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findByIdAndDelete(req.params.id);
    if (!vehicle) {
      res.status(404);
      throw new Error('Vehicle not found');
    }
    res.json({ message: 'Vehicle removed' });
  } catch (error) {
    next(error);
  }
};
