const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('calculator', {
    title: 'Kalkulator Pajak - TaxPro',
    currentPage: 'calculator'
  });
});

router.post('/calculate', (req, res) => {
  const { income, taxType, status } = req.body;
  const grossIncome = parseFloat(income) || 0;
  let tax = 0;
  let ptkp = 0;
  let details = [];

  if (taxType === 'pph21') {
    // PTKP 2024
    switch (status) {
      case 'TK0': ptkp = 54000000; break;
      case 'TK1': ptkp = 58500000; break;
      case 'TK2': ptkp = 63000000; break;
      case 'TK3': ptkp = 67500000; break;
      case 'K0': ptkp = 58500000; break;
      case 'K1': ptkp = 63000000; break;
      case 'K2': ptkp = 67500000; break;
      case 'K3': ptkp = 72000000; break;
      default: ptkp = 54000000;
    }

    const pkp = Math.max(0, grossIncome - ptkp);

    // Progressive tax rates
    if (pkp <= 60000000) {
      tax = pkp * 0.05;
      details.push({ bracket: 'Rp 0 - 60 Juta', rate: '5%', amount: tax });
    } else if (pkp <= 250000000) {
      tax = 60000000 * 0.05 + (pkp - 60000000) * 0.15;
      details.push({ bracket: 'Rp 0 - 60 Juta', rate: '5%', amount: 3000000 });
      details.push({ bracket: 'Rp 60 Juta - 250 Juta', rate: '15%', amount: (pkp - 60000000) * 0.15 });
    } else if (pkp <= 500000000) {
      tax = 60000000 * 0.05 + 190000000 * 0.15 + (pkp - 250000000) * 0.25;
      details.push({ bracket: 'Rp 0 - 60 Juta', rate: '5%', amount: 3000000 });
      details.push({ bracket: 'Rp 60 Juta - 250 Juta', rate: '15%', amount: 28500000 });
      details.push({ bracket: 'Rp 250 Juta - 500 Juta', rate: '25%', amount: (pkp - 250000000) * 0.25 });
    } else if (pkp <= 5000000000) {
      tax = 60000000 * 0.05 + 190000000 * 0.15 + 250000000 * 0.25 + (pkp - 500000000) * 0.30;
      details.push({ bracket: 'Rp 0 - 60 Juta', rate: '5%', amount: 3000000 });
      details.push({ bracket: 'Rp 60 Juta - 250 Juta', rate: '15%', amount: 28500000 });
      details.push({ bracket: 'Rp 250 Juta - 500 Juta', rate: '25%', amount: 62500000 });
      details.push({ bracket: 'Rp 500 Juta - 5 Miliar', rate: '30%', amount: (pkp - 500000000) * 0.30 });
    } else {
      tax = 60000000 * 0.05 + 190000000 * 0.15 + 250000000 * 0.25 + 4500000000 * 0.30 + (pkp - 5000000000) * 0.35;
      details.push({ bracket: 'Rp 0 - 60 Juta', rate: '5%', amount: 3000000 });
      details.push({ bracket: 'Rp 60 Juta - 250 Juta', rate: '15%', amount: 28500000 });
      details.push({ bracket: 'Rp 250 Juta - 500 Juta', rate: '25%', amount: 62500000 });
      details.push({ bracket: 'Rp 500 Juta - 5 Miliar', rate: '30%', amount: 1350000000 });
      details.push({ bracket: 'Di atas 5 Miliar', rate: '35%', amount: (pkp - 5000000000) * 0.35 });
    }

    res.json({
      grossIncome,
      ptkp,
      pkp,
      tax: Math.round(tax),
      effectiveRate: grossIncome > 0 ? ((tax / grossIncome) * 100).toFixed(2) : '0.00',
      details: details.map(d => ({ ...d, amount: Math.round(d.amount) }))
    });
  } else {
    // PPN 11%
    tax = grossIncome * 0.11;
    res.json({
      grossIncome,
      tax: Math.round(tax),
      rate: '11%',
      totalWithTax: Math.round(grossIncome + tax)
    });
  }
});

module.exports = router;
