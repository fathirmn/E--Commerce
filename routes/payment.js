const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { loadOrders, saveOrders } = require('./order');

const router = express.Router();

const UPLOAD_DIR = path.join(__dirname, '..', 'public', 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `proof-${req.params.orderId}-${Date.now()}${ext}`);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ok = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'].includes(file.mimetype);
    cb(ok ? null : new Error('Format file harus JPG/PNG/WEBP/PDF'), ok);
  },
});

const BANKS = [
  { name: 'BCA', accountNumber: '1234567890', accountName: 'PT Tax Service Indonesia' },
  { name: 'Mandiri', accountNumber: '0987654321', accountName: 'PT Tax Service Indonesia' },
];

router.get('/payment/:orderId', (req, res) => {
  const orders = loadOrders();
  const order = orders.find(o => o.id === Number(req.params.orderId));
  if (!order) return res.status(404).send('Order tidak ditemukan');
  res.render('payment', { order, banks: BANKS });
});

router.post('/payment/:orderId/confirm', upload.single('proof'), (req, res) => {
  const orders = loadOrders();
  const idx = orders.findIndex(o => o.id === Number(req.params.orderId));
  if (idx === -1) return res.status(404).send('Order tidak ditemukan');
  if (!req.file) return res.status(400).send('Bukti transfer wajib diupload');

  orders[idx].proofPath = `/uploads/${req.file.filename}`;
  orders[idx].status = 'waiting verification';
  orders[idx].confirmedAt = new Date().toISOString();
  saveOrders(orders);

  res.redirect(`/invoice/${orders[idx].id}`);
});

module.exports = router;
