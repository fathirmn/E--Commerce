# TaxPro — Tax Service E-Commerce Website

Website e-commerce untuk layanan konsultan pajak profesional. Customer bisa memesan paket layanan pajak, bayar via transfer bank, dan melacak progres pengerjaan secara real-time dari pendaftaran sampai selesai (finished) — layaknya e-commerce pada umumnya.

**🌐 Live:** https://tax-service-website.onrender.com

---

## ✨ Fitur Utama

### Untuk Customer
- 🏠 **Landing page** profesional dengan hero, layanan unggulan, dan statistik
- 📋 **Katalog layanan** pajak (SPT, NPWP, Konsultasi, Pajak Badan, PPN, Audit)
- 🧮 **Kalkulator pajak** interaktif
- 🛒 **Order online** — pilih paket, isi data, dapat referensi unik
- 💳 **Instruksi pembayaran** dengan kode unik 3 digit untuk verifikasi manual
- 📤 **Upload bukti transfer** (JPG/PNG/WEBP/PDF, max 5MB)
- 📍 **Tracking order timeline** 6 langkah (pesan → bayar → verifikasi → meeting → pengerjaan → finished)
- 🔍 **Lacak pesanan** via ID / referensi / email
- 🎉 **Banner "FINISHED" dengan confetti** saat layanan selesai
- 🔄 **Auto-refresh** halaman tracking setiap 60 detik

### Untuk Admin
- 🔐 Dashboard dilindungi token (`/admin/orders?token=...`)
- 📊 Tabel seluruh pesanan dengan status berwarna
- 🖼️ Preview bukti transfer customer
- 📅 Input **tanggal meeting**, **jadwal pengerjaan**, dan **catatan** untuk customer
- 🔁 Ubah status order: `pending → waiting verification → paid → meeting scheduled → in progress → finished`

---

## 🛠️ Tech Stack

- **Runtime:** Node.js 18+
- **Framework:** Express.js 4
- **Template:** EJS
- **File upload:** Multer
- **Storage:** JSON file (no database)
- **Styling:** Vanilla CSS + Font Awesome + Google Fonts (Inter)

---

## 🚀 Menjalankan Lokal

```bash
git clone https://github.com/fathirmn/E--Commerce.git
cd E--Commerce
npm install
npm start
```

Buka http://localhost:3000

Untuk auto-reload saat development:
```bash
npm run dev
```

---

## 🌐 Deploy ke Production

Panduan lengkap ada di **[DEPLOY.md](./DEPLOY.md)**.

Singkatnya: push ke GitHub → connect ke Render.com → set env var `ADMIN_TOKEN` → Deploy. Selesai dalam 5 menit.

---

## 🔑 Environment Variables

| Key | Wajib? | Default | Keterangan |
|---|---|---|---|
| `PORT` | - | 3000 | Auto-di-set oleh Render/Railway |
| `ADMIN_TOKEN` | **Ya** | `admin123` | Token untuk akses admin dashboard. **Wajib diganti di production!** |

---

## 📂 Struktur Projek

```
tax-service-website/
├── app.js                  # Entry point Express
├── package.json
├── render.yaml             # Config deploy Render
├── Procfile                # Config deploy Heroku/Railway
├── DEPLOY.md               # Panduan deployment
├── data/
│   └── orders.json         # Database sederhana (JSON)
├── public/
│   ├── css/style.css
│   ├── js/main.js
│   ├── images/
│   └── uploads/            # Bukti transfer customer
├── routes/
│   ├── index.js            # Homepage
│   ├── services.js         # Katalog layanan
│   ├── about.js, contact.js, calculator.js
│   ├── order.js            # Form order + track
│   ├── payment.js          # Instruksi bayar + upload bukti
│   ├── invoice.js          # Halaman invoice
│   └── admin.js            # Admin dashboard
└── views/                  # Template EJS
    ├── index.ejs, services.ejs, about.ejs, ...
    ├── order.ejs, payment.ejs, invoice.ejs
    ├── track.ejs           # Timeline tracking customer
    ├── track-search.ejs    # Form pencarian order
    ├── admin.ejs           # Dashboard admin
    └── partials/           # Header & footer shared
```

---

## 🎨 Alur Order End-to-End

1. **Customer** pilih paket di `/services` → isi form order
2. **Sistem** generate order ID + referensi unik + jumlah bayar dengan kode unik 3 digit
3. **Customer** transfer ke rekening yang tertera di `/payment/:id` → upload bukti
4. **Admin** buka `/admin/orders?token=...` → verifikasi bukti → ubah status ke `paid`
5. **Admin** set tanggal meeting → customer lihat di `/track/:id`
6. **Admin** set jadwal pengerjaan setelah meeting
7. **Admin** tandai `finished` saat selesai → banner FINISHED + confetti muncul di halaman tracking customer

---

## 📝 Lisensi

Proyek tugas kuliah e-commerce. Bebas digunakan untuk pembelajaran.

---

**Dibangun oleh [@fathirmn](https://github.com/fathirmn)**
