import Payment from '../models/Payment.js';
import ServiceOrder from '../models/ServiceOrder.js';
import Customer from '../models/Customer.js';
import { sendPaymentConfirmationEmail } from '../utils/emailService.js';

export const getPayments = async (req, res, next) => {
  try {
    const payments = await Payment.find()
      .populate({ path: 'serviceOrder', populate: [{ path: 'customer', select: 'name' }, { path: 'vehicle', select: 'make model' }] });
    res.json(payments);
  } catch (error) {
    next(error);
  }
};

export const getPaymentById = async (req, res, next) => {
  try {
    const payment = await Payment.findById(req.params.id)
      .populate({ path: 'serviceOrder', populate: [{ path: 'customer', select: 'name' }, { path: 'vehicle', select: 'make model' }] });
    if (!payment) {
      res.status(404);
      throw new Error('Payment not found');
    }
    res.json(payment);
  } catch (error) {
    next(error);
  }
};

export const createPayment = async (req, res, next) => {
  try {
    const { serviceOrder: orderId, amount } = req.body;
    const serviceOrder = await ServiceOrder.findById(orderId);
    if (!serviceOrder) {
      res.status(404);
      throw new Error('Service order not found');
    }
    const payment = new Payment(req.body);
    const createdPayment = await payment.save();

    // Fetch customer and send payment confirmation email (non-blocking)
    const customer = await Customer.findById(serviceOrder.customer);
    if (customer) {
      sendPaymentConfirmationEmail(createdPayment, customer, serviceOrder);
    }

    res.status(201).json(createdPayment);
  } catch (error) {
    next(error);
  }
};

export const updatePayment = async (req, res, next) => {
  try {
    const payment = await Payment.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!payment) {
      res.status(404);
      throw new Error('Payment not found');
    }
    res.json(payment);
  } catch (error) {
    next(error);
  }
};

export const deletePayment = async (req, res, next) => {
  try {
    const payment = await Payment.findByIdAndDelete(req.params.id);
    if (!payment) {
      res.status(404);
      throw new Error('Payment not found');
    }
    res.json({ message: 'Payment removed' });
  } catch (error) {
    next(error);
  }
};

