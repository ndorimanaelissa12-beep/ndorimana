import ServiceOrder from '../models/ServiceOrder.js';

export const getServiceOrders = async (req, res, next) => {
  try {
    const orders = await ServiceOrder.find()
      .populate('customer', 'name phone email')
      .populate('vehicle', 'make model licensePlate')
      .populate('mechanic', 'name specialty');
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

export const getServiceOrderById = async (req, res, next) => {
  try {
    const order = await ServiceOrder.findById(req.params.id)
      .populate('customer', 'name phone email')
      .populate('vehicle', 'make model licensePlate')
      .populate('mechanic', 'name specialty');
    if (!order) {
      res.status(404);
      throw new Error('Service order not found');
    }
    res.json(order);
  } catch (error) {
    next(error);
  }
};

export const createServiceOrder = async (req, res, next) => {
  try {
    const order = new ServiceOrder(req.body);
    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (error) {
    next(error);
  }
};

export const updateServiceOrder = async (req, res, next) => {
  try {
    const order = await ServiceOrder.findById(req.params.id);
    if (!order) {
      res.status(404);
      throw new Error('Service order not found');
    }

    Object.assign(order, req.body);
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    next(error);
  }
};

export const deleteServiceOrder = async (req, res, next) => {
  try {
    const order = await ServiceOrder.findByIdAndDelete(req.params.id);
    if (!order) {
      res.status(404);
      throw new Error('Service order not found');
    }
    res.json({ message: 'Service order removed' });
  } catch (error) {
    next(error);
  }
};
