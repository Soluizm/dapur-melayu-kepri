# Website Dapur Melayu Kepri (HTML, Tailwind CSS, JS)

Website UMKM kuliner & oleh-oleh khas Kepulauan Riau (**Dapur Melayu Kepri**) yang dibangun 100% menggunakan **HTML, Tailwind CSS, dan JavaScript** — tanpa PHP dan tanpa perlu build step.

## Struktur File Utama
- `index.html` — Halaman Pembeli (Hero, Daftar Menu 11 Kuliner Khas Kepri, Filter & Pencarian, 3 Paket Hemat, Keunggulan, Testimoni, FAQ, Drawer Keranjang & Checkout WhatsApp).
- `seller.html` — Halaman Penjual / Dashboard UMKM (PIN demo `123456`, KPI & grafik Chart.js, Pesanan Masuk & Manual, Cetak Struk PDF, Kelola Menu & Toggle Stok, Pengaturan Toko/WA, dan Export CSV/JSON).
- `assets/css/custom.css` — Pola Melayu halus dan gaya tambahan pelengkap Tailwind CSS.
- `assets/js/app.js` — Logika halaman pembeli + sinkronisasi real-time `localStorage` dengan Dashboard Penjual.
- `assets/js/seller.js` — Logika Dashboard Penjual (CRUD menu, stok, pesanan, cetak struk, export CSV/JSON).

## Cara Membuka Website
1. **Paling mudah:** Klik dua kali file `index.html` langsung di File Explorer (langsung jalan di browser).
2. **Atau pakai Live Server / server lokal:**
   ```powershell
   npx serve 06_OUTPUT_PRODUK/website
   ```
   *(Atau klik "Go Live" di VS Code / Antigravity).*

## Cara Ganti Nomor WhatsApp
1. **Cara paling mudah (tanpa edit kode):** Buka `seller.html` (PIN demo: `123456`) → tab **Pengaturan & Laporan** → ubah **Nomor WhatsApp Aktif** (`628...`) lalu klik **Simpan**.
2. **Atau edit default di kode:** Buka `assets/js/app.js` dan `assets/js/seller.js`, lalu ubah `whatsappNumber` pada `DEFAULT_STORE_CONFIG`.
