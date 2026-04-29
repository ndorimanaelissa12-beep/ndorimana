import mongoose from 'mongoose';

const mechanicSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  phone: { type: String, trim: true },
  email: { type: String, trim: true },
  specialty: { type: String, trim: true },
  notes: { type: String, trim: true }
}, { timestamps: true });

const Mechanic = mongoose.model('Mechanic', mechanicSchema);
export default Mechanic;
