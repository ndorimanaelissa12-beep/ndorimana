import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  make: { type: String, required: true, trim: true },
  model: { type: String, required: true, trim: true },
  year: { type: Number },
  licensePlate: { type: String, trim: true },
  vin: { type: String, trim: true },
  mileage: { type: Number },
  notes: { type: String, trim: true }
}, { timestamps: true });

const Vehicle = mongoose.model('Vehicle', vehicleSchema);
export default Vehicle;
