const router = require('express').Router();
const Order = require('../models/Order');

router.get('/', async (_req, res) => {
  const orders = await Order.find({}).populate('items.product').sort({ createdAt: -1 });
  res.json(orders);
});

router.get('/:id', async (req, res) => {
  const o = await Order.findById(req.params.id).populate('items.product');
  if (!o) return res.status(404).json({ message: 'Not found' });
  res.json(o);
});

router.put('/:id/status', async (req, res) => {
  const o = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  res.json({ message: 'Updated', order: o });
});

module.exports = router;
