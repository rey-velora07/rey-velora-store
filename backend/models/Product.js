const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { ar: String, en: String },
    description: { ar: String, en: String },
    price: { type: Number, required: true },
    sizes: [{ type: String }],
    image: { type: String, default: '' },
    active: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
