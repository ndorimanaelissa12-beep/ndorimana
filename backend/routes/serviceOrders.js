import express from 'express';
import {
  getServiceOrders,
  getServiceOrderById,
  createServiceOrder,
  updateServiceOrder,
  deleteServiceOrder
} from '../controllers/serviceOrderController.js';

const router = express.Router();

router.route('/').get(getServiceOrders).post(createServiceOrder);
router.route('/:id').get(getServiceOrderById).put(updateServiceOrder).delete(deleteServiceOrder);

export default router;
