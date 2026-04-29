import Mechanic from '../models/Mechanic.js';

export const getMechanics = async (req, res, next) => {
  try {
    const mechanics = await Mechanic.find().sort({ createdAt: -1 });
    res.json(mechanics);
  } catch (error) {
    next(error);
  }
};

export const getMechanicById = async (req, res, next) => {
  try {
    const mechanic = await Mechanic.findById(req.params.id);
    if (!mechanic) {
      res.status(404);
      throw new Error('Mechanic not found');
    }
    res.json(mechanic);
  } catch (error) {
    next(error);
  }
};

export const createMechanic = async (req, res, next) => {
  try {
    const mechanic = new Mechanic(req.body);
    const createdMechanic = await mechanic.save();
    res.status(201).json(createdMechanic);
  } catch (error) {
    next(error);
  }
};

export const updateMechanic = async (req, res, next) => {
  try {
    const mechanic = await Mechanic.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!mechanic) {
      res.status(404);
      throw new Error('Mechanic not found');
    }
    res.json(mechanic);
  } catch (error) {
    next(error);
  }
};

export const deleteMechanic = async (req, res, next) => {
  try {
    const mechanic = await Mechanic.findByIdAndDelete(req.params.id);
    if (!mechanic) {
      res.status(404);
      throw new Error('Mechanic not found');
    }
    res.json({ message: 'Mechanic removed' });
  } catch (error) {
    next(error);
  }
};
