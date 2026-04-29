import mongoose from 'mongoose';

const serviceOrderSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  mechanic: { type: mongoose.Schema.Types.ObjectId, ref: 'Mechanic' },
  description: { type: String, required: true, trim: true },
  status: {
    type: String,
    enum: ['pending', 'in progress', 'completed', 'cancelled'],
    default: 'pending'
  },
  services: [
    {
      title: { type: String, required: true, trim: true },
      price: { type: Number, required: true, default: 0 },
      quantity: { type: Number, required: true, default: 1 }
    }
  ],
  partsCost: { type: Number, default: 0 },
  laborCost: { type: Number, default: 0 },
  totalCost: { type: Number, default: 0 },
  notes: { type: String, trim: true }
}, { timestamps: true });

serviceOrderSchema.pre('save', function (next) {
  const serviceTotal = this.services.reduce((sum, item) => sum + item.price * item.quantity, 0);
  this.totalCost = serviceTotal + this.partsCost + this.laborCost;
  next();
});

const ServiceOrder = mongoose.model('ServiceOrder', serviceOrderSchema);
export default ServiceOrder;
