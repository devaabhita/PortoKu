# PortoKu — Generator Portofolio Mahasiswa IT

**PortoKu** adalah aplikasi web generator portofolio satu halaman (*single-page website*) berbahasa Indonesia yang ditujukan untuk mahasiswa Teknik Informatika semester 3–8. Pengguna cukup mengisi formulir 4 langkah tanpa coding dan langsung menghasilkan halaman portofolio HTML nyata yang dapat dibagikan melalui URL maupun diunduh untuk dibuka secara offline.

> **Janji produk:** *"Portofolio profesional jadi dalam 10 menit, tanpa coding."*

## Fitur Utama

- **Formulir Terstruktur 4 Langkah:**
  1. **Profil:** Nama lengkap, jabatan/target peran, kampus, semester, bio singkat (maks. 300 karakter dengan penghitung), dan unggah foto profil (tersimpan lokal sebagai data URL).
  2. **Keahlian:** Input tag keahlian (minimal 3) dengan saran otomatis populer (`JavaScript`, `Python`, `React`, `SQL`, `Figma`, `Git`, dll.).
  3. **Proyek (1–3 proyek):** Setiap proyek dilengkapi 4 kolom panduan terstruktur (**Masalah**, **Solusi**, **Teknologi yang dipakai**, dan **Hasil/Dampak**) beserta tautan GitHub dan demo.
  4. **Kontak & Template:** Email, LinkedIn, GitHub, WhatsApp, pilihan template, serta panduan domain kustom (Premium).
- **Live Preview & Mode Contoh 1 Klik:** Pratinjau berubah seketika saat mengetik dan tersedia tombol **Isi contoh** serta **Mulai dari awal**.
- **2 Template Berbeda:**
  - **Bersih (Gratis):** Tema terang modern, tipografi sans-serif, aksen biru, dan watermark kecil *"Dibuat dengan PortoKu"* di footer.
  - **Terminal (Premium):** Tema gelap bergaya terminal/kode dengan tipografi monospace, aksen hijau, tanpa watermark.
- **Publikasi Tanpa Backend:** Data portofolio dimampatkan ke string base64 di URL (`/p/<data>`) sehingga tautan publik bekerja tanpa server/database.
- **Unduh HTML Mandiri & Ekspor PDF:** Menghasilkan berkas `<nama-pengguna>-portofolio.html` dengan CSS inline (tanpa dependensi eksternal) serta fitur ekspor PDF/CV A4 (`window.print()`).
- **Mode Demo Premium:** Simulasi modal QRIS berlabel *"Mode demo: belum ada pembayaran sungguhan"* untuk mencoba fitur Premium (`Rp25.000 sekali bayar`) yang disimpan di `localStorage`.

## Tech Stack

- **Vite + React + TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM** (`react-router-dom`)
- **lz-string** untuk kompresi payload URL `/p/:data`
- **Lucide React** untuk ikon antarmuka
- **@fontsource/inter** untuk tipografi antarmuka

## Cara Menjalankan di Lokal

Pastikan **Node.js** (disarankan v18+) dan **npm** sudah terpasang.

```bash
# 1. Instal dependensi
npm install

# 2. Jalankan server pengembangan
npm run dev
```

Buka URL yang tampil di terminal (umumnya `http://localhost:5173`).

Untuk membuat build produksi:

```bash
npm run build
npm run preview
```

## Cara Deploy Statis

Proyek ini sudah menyertakan konfigurasi *SPA rewrite* untuk **Vercel** (`vercel.json`) dan **Netlify** (`public/_redirects`) agar rute `/buat` dan `/p/:data` berjalan normal saat dibuka langsung.

### Deploy ke Vercel

1. Push repositori proyek ke GitHub/GitLab/Bitbucket, lalu impor proyek di [vercel.com](https://vercel.com).
2. Vercel otomatis mendeteksi **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
3. Klik **Deploy**. File `vercel.json` sudah mengatur fallback ke `index.html`.
4. Atau melalui Vercel CLI:
   ```bash
   npm i -g vercel
   vercel --prod
   ```

### Deploy ke Netlify

1. Hubungkan repositori di [netlify.com](https://app.netlify.com), atau seret folder `dist/` hasil `npm run build` ke Netlify Drop.
2. Pengaturan build:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. File `public/_redirects` (`/* /index.html 200`) memastikan seluruh tautan `/p/:data` dapat dibuka langsung tanpa error 404.
