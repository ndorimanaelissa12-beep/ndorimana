import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/Customer.js'; // Reuse Customer model for auth (add admin/mechanic flags later)
import dotenv from 'dotenv';
import { sendRegistrationEmail } from '../utils/emailService.js';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';

export const register = async (req, res, next) => {
  try {
    const { email, password, role = 'customer', name, phone } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400);
      throw new Error('User already exists');
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = new User({
      name,
      email,
      password: hashedPassword,
      phone,
      role // customer, mechanic, admin
    });

    await user.save();

    // Send registration confirmation email (non-blocking)
    sendRegistrationEmail({
      name: user.name,
      email: user.email,
      role: user.role,
    });

    // Generate token (without password)
    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.status(201).json({
      user: { id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone },
      token
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await bcrypt.compare(password, user.password))) {
      res.status(401);
      throw new Error('Invalid credentials');
    }

    // Generate token
    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      user: { id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone },
      token
    });
  } catch (error) {
    next(error);
  }
};
