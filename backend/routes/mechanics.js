import express from 'express';
import {
  getMechanics,
  getMechanicById,
  createMechanic,
  updateMechanic,
  deleteMechanic
} from '../controllers/mechanicController.js';

const router = express.Router();

router.route('/').get(getMechanics).post(createMechanic);
router.route('/:id').get(getMechanicById).put(updateMechanic).delete(deleteMechanic);

export default router;
