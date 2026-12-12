# 📱 SIMOBILE — Sistem Informasi Kasir & Manajemen Toko

**SIMOBILE** adalah aplikasi web & mobile berbasis **Ionic Framework (Angular)** yang dirancang untuk membantu operasional kasir (*Point of Sale*), pengelolaan inventaris barang, pencatatan transaksi penjualan, serta pemantauan ringkasan bisnis pada **Toko Makmur Jaya**.

---

## ✨ Fitur Utama

* **📊 Dashboard Statistik:** Ringkasan jumlah produk, total transaksi harian, dan informasi produk terlaris secara *real-time*.
* **📦 Manajemen Produk (CRUD + Kamera):** Tambah, ubah, dan hapus data produk lengkap dengan dukungan pengambilan foto produk menggunakan **Capacitor Camera** & **Ionic PWA Elements**.
* **🛒 Keranjang Belanja & Kasir:** Pengelolaan keranjang belanja dengan validasi otomatis terhadap ketersediaan stok barang.
* **🧾 Riwayat Transaksi:** Pencatatan transaksi penjualan dan detail item belanja.
* **💾 Penyimpanan Lokal & Sinkronisasi Offline:** Dukungan penyimpanan lokal menggunakan **IndexedDB (Dexie.js)** dan `localStorage` dengan pemantauan status koneksi otomatis (`SyncService`) serta simulasi REST API menggunakan **JSON Server**.
* **🌓 Tema Terang & Gelap (Light / Dark Mode):** Pengaturan tampilan antarmuka yang dapat disesuaikan melalui halaman Pengaturan (`ThemeService`).

---

## 🛠️ Teknologi yang Digunakan

* **Framework Frontend:** Ionic Angular (NgModule Architecture)
* **Bahasa Pemrograman:** TypeScript, HTML5, SCSS
* **Penyimpanan & Backend Simulasi:** Dexie.js (IndexedDB), JSON Server (`db.json`)
* **Plugin Native / Web:** `@capacitor/camera`, `@ionic/pwa-elements`

---

## 🚀 Cara Menjalankan Proyek di Lokal

1. **Clone repository ini:**
   ```bash
   git clone [https://github.com/USERNAME_ANDA/SIMOBILE.git](https://github.com/USERNAME_ANDA/SIMOBILE.git)
   cd SIMOBILE
