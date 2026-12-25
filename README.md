# Publisinfo

Website katalog layanan publikasi 200+ media massa dan siaran pers **Publisinfo** (*"Dari Anda, Untuk Jangkau Mereka."*).

## Deploy ke Vercel

Proyek ini adalah aplikasi statis **React + Vite** sehingga tidak membutuhkan server backend maupun environment variable tambahan di Vercel.

### Opsi 1: Import dari GitHub (Disarankan)
1. Push seluruh file proyek ini ke repository GitHub Anda.
2. Buka [vercel.com/new](https://vercel.com/new) dan pilih repository tersebut.
3. Pengaturan sudah otomatis terbaca dari `vercel.json`:
   - **Framework Preset:** `Vite`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Klik **Deploy**.

### Opsi 2: Deploy via Vercel CLI
```bash
npm install
npm run build
npx vercel --prod
```

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

Untuk memeriksa build produksi secara lokal:
```bash
npm run build
npm run preview
```

File `dist/index.html` juga sudah dibundel agar tetap bisa dibuka langsung sebagai HTML preview offline.
