# SIMOBILE — Sistem Informasi Kasir & Manajemen Toko

**SIMOBILE** adalah aplikasi Progressive Web App (PWA) kasir dan manajemen inventaris berbasis **Ionic Framework (Angular)** untuk **Toko Makmur Jaya**.

## Fitur Utama
- **Integrasi REST API & Nested JSON:** Terhubung ke backend REST API (`json-server`) dengan struktur transaksi bersarang (`cashier`, `customer`, `items`).
- **CRUD Produk Lengkap:** Tambah, lihat detail, ubah, dan hapus produk langsung ke server database & IndexedDB.
- **Mode Offline & Auto-Sync (IndexedDB):** Tetap dapat diakses saat offline dan otomatis sinkron saat online kembali (`SyncService`).
- **Camera Handling & Kelola Foto:** Ambil foto produk lewat Capacitor Camera (`@capacitor/camera` & `@ionic/pwa-elements`) dengan penanganan penolakan izin, kompresi otomatis, serta halaman Kelola Foto Produk.
- **Local Storage:** Menyimpan tema gelap/terang (`ThemeService`) dan keranjang belanja (`CartService`).
- **Peta Lokasi Cabang (Leaflet):** Menampilkan titik lokasi cabang beserta popup nama, alamat, dan jam operasional.
- **Progressive Web App (PWA):** Dapat di-install ke home screen (ikon aplikasi, splash screen, service worker, dan fallback `offline.html`).

## Cara Instalasi & Menjalankan Aplikasi
1. Instalasi dependensi: `npm install`
2. Jalankan backend mock API: `npx json-server --watch db.json --port 3000`
   - Endpoint: `GET/POST/PUT/PATCH/DELETE /products`, `GET/POST /transactions`, `GET /branches`
3. Jalankan aplikasi (development): `ionic serve` (buka `http://localhost:8100`)
4. Jalankan mode PWA production (uji install & offline total): `npm run build` lalu `npx http-server www -p 8080`
