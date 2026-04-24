# 🚀 Panduan Deploy Tax Service Website

Dokumen ini memandu kamu deploy website ke internet supaya bisa diakses publik.
Platform yang direkomendasikan: **Render.com** (gratis, paling mudah untuk Node.js).

Alternatif lain yang juga didukung:
- **Railway.app** — gratis $5 credit/bulan, sangat mudah
- **Vercel** — gratis tapi perlu konfigurasi tambahan untuk Express
- **Fly.io** — gratis tapi butuh CLI

---

## ⚠️ Penting Dibaca Dulu

Website ini menyimpan data di **file JSON** (`data/orders.json`) dan **folder upload** (`public/uploads/`).

Di hosting **GRATIS**, filesystem bersifat *ephemeral* (hilang setiap kali server restart / deploy ulang).

**Solusi:**
- **Gratis total:** data akan reset tiap deploy. OK untuk demo tugas kuliah.
- **Berbayar murah (~$1/bulan):** gunakan *persistent disk* (sudah saya siapkan di `render.yaml`).

---

## 📦 Opsi 1: Deploy ke Render.com (REKOMENDASI)

### Langkah 1 — Push kode ke GitHub

1. Buat akun GitHub di https://github.com (jika belum punya).
2. Buat repository baru (private atau public bebas), misalnya nama: `tax-service-website`.
3. Buka terminal di folder projek:
   ```bash
   cd "C:\Users\fatir\OneDrive\Documents\TUGAS E COMERCE\tax-service-website"
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/USERNAME-KAMU/tax-service-website.git
   git push -u origin main
   ```
   Ganti `USERNAME-KAMU` dengan username GitHub kamu.

### Langkah 2 — Deploy di Render

1. Buka https://render.com → **Sign up** pakai akun GitHub.
2. Di dashboard, klik **New +** → **Web Service**.
3. Pilih repository `tax-service-website` yang barusan kamu push.
4. Isi form:
   - **Name:** `tax-service-website` (atau bebas)
   - **Region:** Singapore (paling dekat Indonesia)
   - **Branch:** `main`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** **Free**
5. Scroll ke **Environment Variables**, tambahkan:
   - Key: `ADMIN_TOKEN` → Value: string acak kuat (misalnya `X9kL2mN8pQ3rT5vY7wZ1aB4cD6eF0gH`)
   - ⚠️ **Jangan pakai `admin123`!** Ini token yang melindungi dashboard admin kamu.
6. Klik **Create Web Service**.
7. Tunggu 2–5 menit sampai build selesai. URL publik kamu akan muncul, contoh:
   `https://tax-service-website.onrender.com`

### Langkah 3 — Uji

- Homepage: `https://NAMA-KAMU.onrender.com/`
- Admin: `https://NAMA-KAMU.onrender.com/admin/orders?token=TOKEN-KAMU`
- Track: `https://NAMA-KAMU.onrender.com/track`

**Catatan free tier Render:** jika tidak ada traffic selama 15 menit, server akan *sleep*. Request pertama setelah sleep akan lambat (~30 detik cold start). Ini normal.

### (Opsional) Persistent Disk

Kalau mau data tidak hilang saat deploy:
1. Di service settings → **Disks** → Add Disk
2. Mount path: `/opt/render/project/src/data` (size 1GB = ~$0.25/bulan)
3. Tambah disk kedua untuk uploads: `/opt/render/project/src/public/uploads`

Atau pakai `render.yaml` yang sudah saya siapkan (Render akan otomatis provisioning).

---

## 🚄 Opsi 2: Deploy ke Railway.app

1. Push ke GitHub dulu (sama seperti langkah 1 di atas).
2. Buka https://railway.app → Login pakai GitHub.
3. **New Project** → **Deploy from GitHub repo** → pilih `tax-service-website`.
4. Railway otomatis detect Node.js dan langsung build.
5. Di tab **Variables**, tambahkan `ADMIN_TOKEN=...`.
6. Di tab **Settings** → **Networking** → **Generate Domain** untuk dapat URL publik.

Railway kasih $5 credit tiap bulan — cukup untuk 1 service kecil 24/7 sekitar 20 hari.

---

## 🔧 Opsi 3: Jalankan Lokal (untuk development)

```bash
cd "C:\Users\fatir\OneDrive\Documents\TUGAS E COMERCE\tax-service-website"
npm install
npm start
```

Buka http://localhost:3000

Untuk auto-reload saat edit kode:
```bash
npm run dev
```

---

## 🔐 Checklist Keamanan Sebelum Deploy

- [ ] `ADMIN_TOKEN` di-set ke string acak kuat (bukan `admin123`)
- [ ] `.env` **tidak** ikut ter-commit ke git (sudah ada di `.gitignore`)
- [ ] `public/uploads/*` **tidak** ikut ter-commit (privasi bukti transfer customer)
- [ ] Ganti nomor rekening dummy di `routes/payment.js` dengan rekening asli (atau tandai clear bahwa ini demo)
- [ ] Ganti info kontak di `views/partials/footer.ejs` dan `views/contact.ejs`

---

## 🐛 Troubleshooting

**Build gagal "Cannot find module":**
→ Pastikan `package-lock.json` ter-commit, jalankan `npm install` lalu commit ulang.

**Server jalan tapi halaman 404:**
→ Cek log di dashboard Render/Railway. Biasanya typo path atau file hilang.

**Admin dashboard bilang "Unauthorized":**
→ Pastikan URL-nya include `?token=ADMIN_TOKEN_KAMU` (yang di-set di env vars).

**Upload bukti transfer error "ENOENT":**
→ Folder `public/uploads/` harus ada. File `.gitkeep` sudah memastikan ini.

**Data order hilang setelah deploy:**
→ Itu normal kalau pakai free tier tanpa persistent disk. Lihat bagian "Penting Dibaca Dulu" di atas.

---

## 📞 Butuh Bantuan?

Kalau stuck, tanya saja detail errornya, saya bantu troubleshoot.
