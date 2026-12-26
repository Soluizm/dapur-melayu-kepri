# Website Dapur Melayu Kepri (HTML, Tailwind CSS, JS)

Website UMKM kuliner & oleh-oleh khas Kepulauan Riau (**Dapur Melayu Kepri**) yang dibangun 100% menggunakan **HTML, Tailwind CSS, dan JavaScript** — tanpa PHP dan tanpa perlu build step.

## Struktur File Utama
- `index.html` — Halaman utama (Hero, Daftar Menu 11 Kuliner Khas Kepri, Filter & Pencarian, 3 Paket Hemat, Keunggulan, Testimoni, FAQ, Drawer Keranjang & Checkout WhatsApp).
- `assets/css/custom.css` — Pola Melayu halus dan gaya tambahan pelengkap Tailwind CSS.
- `assets/js/app.js` — Data menu & harga hasil riset, filter kategori, pencarian live, keranjang belanja (`localStorage`), dan format pesan checkout WhatsApp.

## Cara Membuka Website
1. **Paling mudah:** Klik dua kali file `index.html` langsung di File Explorer (langsung jalan di browser).
2. **Atau pakai Live Server / server lokal:**
   ```powershell
   npx serve 06_OUTPUT_PRODUK/website
   ```
   *(Atau klik "Go Live" di VS Code / Antigravity).*

## Cara Ganti Nomor WhatsApp
Buka `assets/js/app.js`, lalu ubah nilai `whatsappNumber` pada bagian `STORE_CONFIG` di baris paling atas menjadi nomor WA aktif Anda (format `628...`).
