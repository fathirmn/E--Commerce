const express = require('express');
const { loadOrders } = require('./order');

const router = express.Router();

router.get('/invoice/:orderId', (req, res) => {
  const orders = loadOrders();
  const order = orders.find(o => o.id === Number(req.params.orderId));
  if (!order) return res.status(404).send('Order tidak ditemukan');
  res.render('invoice', { order });
});

module.exports = router;
