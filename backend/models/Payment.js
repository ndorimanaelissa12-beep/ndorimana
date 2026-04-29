import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  serviceOrder: { type: mongoose.Schema.Types.ObjectId, ref: 'ServiceOrder', required: true },
  amount: { type: Number, required: true, default: 0 },
  method: {
    type: String,
    enum: ['cash', 'card', 'transfer', 'other'],
    default: 'cash'
  },
  paidAt: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ['pending', 'paid', 'refunded'],
    default: 'paid'
  },
  notes: { type: String, trim: true }
}, { timestamps: true });

const Payment = mongoose.model('Payment', paymentSchema);
export default Payment;
