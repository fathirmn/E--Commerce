const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('index', {
    title: 'TaxPro - Jasa Konsultan Pajak Profesional',
    currentPage: 'home'
  });
});

module.exports = router;
