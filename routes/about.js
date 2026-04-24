const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('about', {
    title: 'Tentang Kami - TaxPro',
    currentPage: 'about'
  });
});

module.exports = router;
