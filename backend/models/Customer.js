import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { 
    type: String, 
    required: true,
    unique: true, 
    trim: true,
    lowercase: true 
  },
  password: { 
    type: String, 
    required: true, 
    minlength: 6 
  },
  phone: { type: String, trim: true },
  address: { type: String, trim: true },
  role: { 
    type: String, 
    enum: ['customer', 'mechanic', 'admin'], 
    default: 'customer' 
  },
  notes: { type: String, trim: true }
}, { timestamps: true });

const Customer = mongoose.model('Customer', customerSchema);
export default Customer;
