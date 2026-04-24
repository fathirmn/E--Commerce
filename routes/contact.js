const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('contact', {
    title: 'Hubungi Kami - TaxPro',
    currentPage: 'contact',
    success: false
  });
});

router.post('/', (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  // Log the contact form submission
  console.log('New contact form submission:', { name, email, phone, subject, message });

  res.render('contact', {
    title: 'Hubungi Kami - TaxPro',
    currentPage: 'contact',
    success: true
  });
});

module.exports = router;
