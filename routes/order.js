const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const DATA_FILE = path.join(__dirname, '..', 'data', 'orders.json');
const PACKAGES = {
  spt: { id: 'spt', name: 'Pelaporan SPT Tahunan', price: 350000 },
  npwp: { id: 'npwp', name: 'Pendaftaran NPWP', price: 200000 },
  konsul: { id: 'konsul', name: 'Konsultasi Pajak (per jam)', price: 150000 },
  badan: { id: 'badan', name: 'Pajak Badan Usaha (Bulanan)', price: 1500000 },
  ppn: { id: 'ppn', name: 'Pelaporan PPN', price: 500000 },
  audit: { id: 'audit', name: 'Audit & Compliance Review', price: 2500000 },
};

function loadOrders() {
  if (!fs.existsSync(DATA_FILE)) return [];
  try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch { return []; }
}

function saveOrders(orders) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(orders, null, 2));
}

function nextOrderId(orders) {
  const max = orders.reduce((m, o) => Math.max(m, o.id), 1000);
  return max + 1;
}

router.get('/order/:packageId', (req, res) => {
  const pkg = PACKAGES[req.params.packageId];
  if (!pkg) return res.status(404).send('Paket tidak ditemukan');
  res.render('order', { pkg, error: null });
});

router.post('/order', (req, res) => {
  const { packageId, name, email, phone, npwp } = req.body;
  const pkg = PACKAGES[packageId];
  if (!pkg) return res.status(400).send('Paket tidak valid');
  if (!name || !email || !phone) {
    return res.render('order', { pkg, error: 'Nama, email, dan telepon wajib diisi.' });
  }

  const orders = loadOrders();
  const id = nextOrderId(orders);
  const uniqueAmount = pkg.price + (id % 1000);
  const reference = `TAX-${id}`;

  const order = {
    id,
    reference,
    packageId: pkg.id,
    packageName: pkg.name,
    price: pkg.price,
    uniqueAmount,
    name, email, phone, npwp: npwp || '',
    status: 'pending',
    proofPath: null,
    meetingDate: null,
    workStartDate: null,
    workEndDate: null,
    finishedAt: null,
    adminNote: '',
    createdAt: new Date().toISOString(),
  };
  orders.push(order);
  saveOrders(orders);

  res.redirect(`/payment/${id}`);
});

// Track landing: search form
router.get('/track', (req, res) => {
  const q = (req.query.q || '').trim();
  if (!q) return res.render('track-search', { error: null, q: '' });

  const orders = loadOrders();
  let match = null;
  const numeric = Number(q.replace(/[^0-9]/g, ''));
  if (numeric) match = orders.find(o => o.id === numeric);
  if (!match) match = orders.find(o => o.reference.toLowerCase() === q.toLowerCase());
  if (!match) match = orders.find(o => o.email.toLowerCase() === q.toLowerCase());

  if (!match) return res.render('track-search', { error: 'Order tidak ditemukan. Cek kembali ID / referensi / email.', q });
  res.redirect(`/track/${match.id}`);
});

// Customer-facing tracking page (e-commerce style timeline)
router.get('/track/:orderId', (req, res) => {
  const orders = loadOrders();
  const order = orders.find(o => o.id === Number(req.params.orderId));
  if (!order) return res.status(404).render('404', { title: 'Order Not Found', currentPage: '' });
  res.render('track', { order });
});

module.exports = { router, loadOrders, saveOrders, PACKAGES };
