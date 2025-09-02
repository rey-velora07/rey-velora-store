const router = require('express').Router();
const Product = require('../models/Product');

// list
router.get('/', async (_req, res) => {
  const items = await Product.find({}).sort({ createdAt: -1 });
  res.json(items);
});

// get one
router.get('/:id', async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  res.json(p);
});

// create (admin)
router.post('/', async (req, res) => {
  const p = await Product.create(req.body);
  res.json({ message: 'Created', product: p });
});

// update (admin)
router.put('/:id', async (req, res) => {
  const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ message: 'Updated', product: p });
});

// delete (admin)
router.delete('/:id', async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
