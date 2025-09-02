const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  quantity: { type: Number, default: 1 },
  size: { type: String, default: '' },
  customSize: {
    length: String,
    chest: String,
    waist: String,
    hips: String,
    notes: String
  },
  unitPrice: Number,
  lineTotal: Number
}, { _id: false });

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    items: [itemSchema],
    subtotal: Number,
    currency: { type: String, default: 'usd' },
    status: { type: String, default: 'pending' }, // pending, paid, canceled, fulfilled
    email: String,
    checkoutSessionId: String
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
