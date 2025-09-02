const router = require('express').Router();
const Stripe = require('stripe');
const stripe = new Stripe(process.env.STRIPE_SECRET);
const Product = require('../models/Product');
const Order = require('../models/Order');
const { sendMail } = require('../utils/mailer');

router.post('/checkout', async (req, res) => {
  try {
    const { items, email, userId } = req.body; 
    // items = [{ productId, quantity, size, customSize }]
    const products = await Product.find({ _id: { $in: items.map(i => i.productId) } });

    const line_items = items.map(i => {
      const p = products.find(pp => pp._id.toString() === i.productId);
      return {
        price_data: {
          currency: 'usd',
          product_data: { name: p?.name?.en || p?.name?.ar || 'Item' },
          unit_amount: Math.round((p.price || 0) * 100)
        },
        quantity: i.quantity
      };
    });

    const subtotal = items.reduce((acc, i) => {
      const p = products.find(pp => pp._id.toString() === i.productId);
      return acc + (p.price * i.quantity);
    }, 0);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items,
      mode: 'payment',
      customer_email: email,
      success_url: `${process.env.FRONTEND_URL}/success`,
      cancel_url: `${process.env.FRONTEND_URL}/cancel`
    });

    const order = await Order.create({
      user: userId || null,
      items: items.map(i => {
        const p = products.find(pp => pp._id.toString() === i.productId);
        return {
          product: p._id,
          quantity: i.quantity,
          size: i.size || '',
          customSize: i.customSize || {},
          unitPrice: p.price,
          lineTotal: p.price * i.quantity
        };
      }),
      subtotal,
      email,
      status: 'pending',
      checkoutSessionId: session.id
    });

    // email admin (طلب جديد)
    await sendMail({
      to: process.env.ADMIN_EMAIL,
      subject: '🛒 طلب جديد',
      html: `<p>وصل طلب جديد بمجموع ${subtotal}$</p>
             <pre>${JSON.stringify(order, null, 2)}</pre>`
    });

    res.json({ url: session.url });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Checkout error' });
  }
});

// Webhook (اختياري) لتأكيد الدفع — مبسّط بالتأكيد اليدوي بالنجاح
router.post('/confirm', async (req, res) => {
  try {
    const { sessionId } = req.body;
    const order = await Order.findOneAndUpdate(
      { checkoutSessionId: sessionId },
      { status: 'paid' },
      { new: true }
    );

    if (order) {
      // email user
      if (order.email) {
        await sendMail({
          to: order.email,
          subject: '✅ تأكيد طلبك',
          html: `<p>شكراً لطلبك! رقم الطلب: ${order._id}</p>
                 <p>المجموع: ${order.subtotal}$</p>`
        });
      }
      res.json({ message: 'Order confirmed' });
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (e) {
    res.status(500).json({ message: 'Confirm error' });
  }
});

module.exports = router;
