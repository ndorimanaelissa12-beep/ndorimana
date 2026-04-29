import express from 'express';
const router = express.Router();
import Customer from '../models/Customer.js'; 
import { protect, admin } from '../middleware/authMiddleware.js';
import bcrypt from 'bcryptjs';

// Route to create a new mechanic
router.post('/add-mechanic', protect, admin, async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await Customer.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const mechanic = await Customer.create({
      name,
      email,
      password: hashedPassword,
      role: 'mechanic',
    });

    res.status(201).json({
      message: 'Mechanic created successfully',
      mechanic: { id: mechanic._id, name: mechanic.name, email: mechanic.email, role: mechanic.role }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
