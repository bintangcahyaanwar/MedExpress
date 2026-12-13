# MedExpress

MedExpress adalah aplikasi web *full-stack* bertema kesehatan yang dikembangkan sebagai *Pair Project* pada Hacktiv8 (Phase 1). Aplikasi ini membantu pengguna mencatat dan menelusuri informasi penyakit, gejala, serta rincian biaya *treatment* secara terstruktur, lengkap dengan fitur pengunduhan *invoice* biaya perawatan.

## Fitur Utama
- **Autentikasi & Manajemen Sesi:** Registrasi akun pasien (meliputi data profil seperti nama, kontak, tanggal lahir, gender, dan golongan darah) serta *login*/*logout* berbasis sesi dan *password hashing*.
- **Hak Akses Berdasarkan Peran:** Pengguna terautentikasi dapat melihat daftar penyakit dan mengunduh *invoice*, sementara akun admin dapat menambah, mengubah, dan menghapus data penyakit.
- **Katalog Penyakit & Rincian Treatment:** Menampilkan informasi penyakit (tingkat/level, deskripsi, gejala, pembuat data) beserta tabel *treatment* (nama *treatment*, kategori, status seperti *Completed*/*Active*/*Scheduled*, harga, dan total biaya).
- **Pencarian & Pengurutan:** Mendukung pencarian berdasarkan nama penyakit serta opsi pengurutan pada daftar penyakit.
- **Unduh Invoice:** Menghasilkan *invoice* rincian biaya perawatan yang siap diunduh langsung dari halaman daftar penyakit.

## Tech Stack
- **Runtime & Framework:** Node.js, Express
- **Template Engine:** EJS
- **Database & ORM:** PostgreSQL, Sequelize
- **Autentikasi & Sesi:** `bcryptjs`, `express-session`
- **Invoice Generation:** `easyinvoice`

## Cara Menjalankan (Lokal)
1. *Clone* repositori ini ke komputer lokal Anda.
2. Instal seluruh *dependencies* dengan `npm install`.
3. Konfigurasikan *environment variables* dan koneksi database PostgreSQL sesuai pengaturan proyek.
4. Jalankan migrasi/*seed* database (jika digunakan) lalu jalankan aplikasi.
5. Akses aplikasi melalui *browser* sesuai *port* yang dikonfigurasi.
