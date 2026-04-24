const express = require('express');
const router = express.Router();

const services = [
  {
    id: 1,
    orderId: 'spt',
    icon: 'fa-file-invoice-dollar',
    title: 'Pelaporan SPT Tahunan',
    description: 'Layanan pelaporan Surat Pemberitahuan (SPT) Tahunan untuk Wajib Pajak Orang Pribadi maupun Badan Usaha. Kami memastikan pelaporan tepat waktu dan akurat.',
    features: ['SPT PPh Orang Pribadi', 'SPT PPh Badan', 'SPT PPN', 'E-Filing & E-Form']
  },
  {
    id: 2,
    orderId: 'ppn',
    icon: 'fa-calculator',
    title: 'Perhitungan Pajak',
    description: 'Jasa perhitungan pajak yang akurat untuk berbagai jenis pajak termasuk PPh 21, PPh 23, PPh 25, PPN, dan pajak lainnya.',
    features: ['PPh Pasal 21', 'PPh Pasal 23', 'PPh Pasal 25/29', 'PPN & PPnBM']
  },
  {
    id: 3,
    orderId: 'konsul',
    icon: 'fa-balance-scale',
    title: 'Konsultasi Pajak',
    description: 'Konsultasi perpajakan dengan konsultan berpengalaman untuk membantu Anda memahami kewajiban pajak dan perencanaan pajak yang optimal.',
    features: ['Tax Planning', 'Tax Review', 'Due Diligence Pajak', 'Pendampingan Pemeriksaan']
  },
  {
    id: 4,
    orderId: 'badan',
    icon: 'fa-book',
    title: 'Pembukuan & Akuntansi',
    description: 'Layanan pembukuan dan akuntansi untuk memastikan laporan keuangan Anda sesuai standar dan siap untuk keperluan perpajakan.',
    features: ['Penyusunan Laporan Keuangan', 'Rekonsiliasi Fiskal', 'Bookkeeping Bulanan', 'Audit Pajak Internal']
  },
  {
    id: 5,
    orderId: 'npwp',
    icon: 'fa-building',
    title: 'Pendirian Usaha & NPWP',
    description: 'Bantuan pengurusan NPWP, PKP, dan dokumen perpajakan lainnya untuk pribadi maupun badan usaha baru.',
    features: ['Pendaftaran NPWP', 'Pengukuhan PKP', 'Pembuatan EFIN', 'Sertifikat Elektronik']
  },
  {
    id: 6,
    orderId: 'audit',
    icon: 'fa-gavel',
    title: 'Keberatan & Banding Pajak',
    description: 'Pendampingan proses keberatan, banding, dan penyelesaian sengketa pajak dengan Direktorat Jenderal Pajak.',
    features: ['Surat Keberatan', 'Banding ke Pengadilan Pajak', 'Peninjauan Kembali', 'Restitusi Pajak']
  }
];

router.get('/', (req, res) => {
  res.render('services', {
    title: 'Layanan Kami - TaxPro',
    currentPage: 'services',
    services
  });
});

module.exports = router;
