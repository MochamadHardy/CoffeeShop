# DySlowkan Coffee & Beverage

Aplikasi web **Coffee Shop & Beverage** full-stack yang terdiri dari **Customer Storefront** (pemesanan online, kustomisasi minuman, checkout, dan pelacakan pesanan) serta **Admin Panel** bergaya AdminLTE untuk mengelola pesanan, kategori, dan menu.

## Tech Stack

- **Frontend:** Vue 3 (Composition API), Vite, Tailwind CSS v4, Pinia, Vue Router
- **Backend:** Laravel 13, Laravel Sanctum (API Token Authentication), PHP GD (Image Resize & WebP)
- **Database:** MySQL

## Fitur Utama

### Customer Storefront
- **Beranda & Menu Unggulan:** Hero banner, tab kategori menu unggulan, dan paket bundling.
- **Katalog Menu (`/menu`):** Filter berdasarkan kategori dan pencarian menu secara real-time.
- **Kustomisasi Minuman (`/menu/:id`):** Pilihan suhu, ukuran gelas, jenis susu, tingkat gula, serta catatan untuk barista dengan kalkulasi harga otomatis.
- **Keranjang Persisten:** Slide-over cart drawer dengan kontrol jumlah, hapus item, dan penyimpanan `localStorage` agar tidak hilang saat halaman di-refresh.
- **Checkout (`/checkout`):** Pilihan pengambilan (`pickup` / `delivery`), metode pembayaran (`QRIS`, `Virtual Account`, `Kasir`), dan pembuatan kode pesanan unik (`DYS-XXXXX`).
- **Lacak Pesanan (`/track`):** Pemantauan status pesanan real-time (`Menunggu Konfirmasi` → `Sedang Diracik` → `Siap Diambil / Diantar` → `Selesai`).

### Admin Panel (`/login` & `/admin/*`)
- **Autentikasi Sanctum:** Halaman login staf/admin dengan token Bearer dan route guard.
- **Dashboard Operasional (`/admin/dashboard`):** Ringkasan total pesanan, pesanan aktif, omzet hari ini, jumlah menu aktif, dan daftar pesanan terbaru.
- **Kelola Pesanan (`/admin/orders`):** Filter berdasarkan status serta pembaruan status pesanan dan status pembayaran.
- **Kelola Menu & Kategori (`/admin/menus`):** CRUD kategori dan menu, toggle aktif/nonaktif, serta upload foto menu dengan validasi server-side, hapus EXIF, dan auto-resize ke WebP (maks 1000×1000 px).

## Struktur Proyek

```text
├── backend/    # Laravel 13 REST API, migrations, seeders, & Sanctum auth
└── frontend/   # Vue 3 + Vite + Tailwind CSS v4 + Pinia
```

## Cara Menjalankan di Lokal

### 1. Backend (Laravel)
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```
Sesuaikan konfigurasi database MySQL di `backend/.env` (`DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`), lalu jalankan:
```bash
php artisan migrate --seed
php artisan storage:link
php artisan serve
```

### 2. Frontend (Vue + Vite)
```bash
cd frontend
npm install
npm run dev
```
Vite dev server otomatis meneruskan request `/api` dan `/storage` ke `http://127.0.0.1:8000`.

### Akun Admin Default (Seeder)
- **URL Login:** `/login`
- **Email:** `admin@dyslowkan.id`
- **Password:** `password123`
