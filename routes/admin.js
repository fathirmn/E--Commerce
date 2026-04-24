const express = require('express');
const { loadOrders, saveOrders } = require('./order');

const router = express.Router();

const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'admin123';
const VALID_STATUSES = [
  'pending',
  'waiting verification',
  'paid',
  'meeting scheduled',
  'in progress',
  'finished',
  'cancelled',
];

function requireToken(req, res, next) {
  const token = req.query.token || req.body.token;
  if (token !== ADMIN_TOKEN) return res.status(401).send('Unauthorized');
  next();
}

router.get('/admin/orders', requireToken, (req, res) => {
  const orders = loadOrders().sort((a, b) => b.id - a.id);
  res.render('admin', { orders, token: ADMIN_TOKEN });
});

router.post('/admin/orders/:orderId/status', requireToken, (req, res) => {
  const { status, meetingDate, workStartDate, workEndDate, adminNote } = req.body;
  if (!VALID_STATUSES.includes(status)) return res.status(400).send('Invalid status');

  const orders = loadOrders();
  const idx = orders.findIndex(o => o.id === Number(req.params.orderId));
  if (idx === -1) return res.status(404).send('Order tidak ditemukan');

  const order = orders[idx];
  order.status = status;
  order.updatedAt = new Date().toISOString();

  if (meetingDate !== undefined) order.meetingDate = meetingDate || null;
  if (workStartDate !== undefined) order.workStartDate = workStartDate || null;
  if (workEndDate !== undefined) order.workEndDate = workEndDate || null;
  if (adminNote !== undefined) order.adminNote = adminNote || '';

  if (status === 'finished' && !order.finishedAt) {
    order.finishedAt = new Date().toISOString();
  }
  if (status !== 'finished') {
    order.finishedAt = null;
  }

  saveOrders(orders);
  res.redirect(`/admin/orders?token=${ADMIN_TOKEN}`);
});

module.exports = router;
