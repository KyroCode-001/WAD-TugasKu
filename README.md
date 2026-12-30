# TugasKu

**Aplikasi pencatat tugas kuliah** — mencatat deadline, mengelompokkan tugas per mata kuliah, dan memantau progres belajar.

> Proyek mata kuliah **Web Application Development** — Cakrawala University

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-5-000000?style=flat-square&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)

---

## Daftar Isi

- [Apa itu TugasKu?](#apa-itu-tugasku)
- [Status Proyek](#status-proyek)
- [Fitur](#fitur)
- [Teknologi yang Dipakai](#teknologi-yang-dipakai)
- [Cara Kerja Aplikasi](#cara-kerja-aplikasi)
- [Struktur Folder](#struktur-folder)
- [Cara Menjalankan](#cara-menjalankan)
- [Daftar Endpoint API](#daftar-endpoint-api)
- [Struktur Database](#struktur-database)
- [Catatan Teknis](#catatan-teknis)
- [Rencana Pengembangan](#rencana-pengembangan)
- [Glosarium](#glosarium)
- [Tentang Pembuat](#tentang-pembuat)

---

## Apa itu TugasKu?

Bayangkan buku agenda sekolah. Kamu menulis PR apa saja yang harus dikerjakan, kapan batas waktunya, dan mana yang sudah selesai. **TugasKu adalah versi digital dari buku agenda itu** — tapi bisa dikelompokkan per mata kuliah, dihitung otomatis, dan ditampilkan dalam bentuk kalender.

Masalah yang ingin diselesaikan sederhana: mahasiswa sering lupa deadline karena catatan tugas tersebar di banyak tempat — grup chat, buku, catatan HP, dan ingatan. TugasKu menyatukannya di satu tempat.

**Untuk siapa aplikasi ini?** Mahasiswa yang ingin melihat semua tugasnya dalam satu layar.

**Untuk pembaca non-teknis:** kamu tidak perlu paham pemrograman untuk membaca README ini. Bagian [Glosarium](#glosarium) di bawah menjelaskan istilah-istilah yang mungkin asing, dengan bahasa sehari-hari.

---

## Status Proyek

**Sedang aktif dikembangkan.**

Aplikasi ini **saat ini berjalan di komputer lokal (localhost)** — belum di-hosting di internet, jadi belum bisa dibuka lewat tautan publik. Cara menjalankannya ada di bagian [Cara Menjalankan](#cara-menjalankan).

Yang sudah selesai dan berfungsi:

- Tampilan frontend dengan 9 halaman
- Backend API yang tersambung ke database
- Penyimpanan data permanen di PostgreSQL

Yang belum ada:

- Tautan demo online
- Sistem login pengguna
- Pengujian otomatis

---

## Fitur

Setiap halaman punya satu tugas spesifik. Berikut daftarnya:

| Halaman | Alamat | Kegunaan |
|---|---|---|
| **Beranda** | `/` | Ringkasan: jumlah tugas, progres penyelesaian, sapaan sesuai waktu |
| **Deadline** | `/deadline` | Daftar tugas yang paling dekat batas waktunya |
| **Kalender** | `/kalender` | Tugas dikelompokkan per tanggal dan bulan |
| **Statistik** | `/statistik` | Angka progres belajar dan jumlah tugas per status |
| **Arsip** | `/arsip` | Tugas yang sudah selesai, disimpan untuk riwayat |
| **Detail Tugas** | `/tugas/:id` | Satu tugas lengkap: judul, mata kuliah, status, deadline |
| **Tambah Tugas** | `/tugas/baru` | Formulir menambah tugas baru |
| **Tips** | `/tips` | Lima panel tips manajemen waktu belajar |
| **Latihan** | `/latihan` | Checklist pribadi dan target harian |

Selain itu ada halaman **404** yang muncul jika alamat yang dibuka tidak ada.

**Kemampuan di balik layar:**

- Data tersimpan permanen di database, bukan hanya di browser
- Status tugas menyesuaikan deadline secara otomatis (dijelaskan di [Catatan Teknis](#catatan-teknis))
- Validasi input: menolak tanggal yang tidak ada (misalnya 31 Februari), menolak nama mata kuliah kosong
- Konfirmasi sebelum menghapus data

---

## Teknologi yang Dipakai

Kalau kamu belum familiar dengan istilah-istilah ini, lihat [Glosarium](#glosarium).

### Bagian yang dilihat pengguna (frontend)

| Teknologi | Fungsinya dalam proyek ini |
|---|---|
| **React** | Membangun tampilan dari potongan kecil bernama komponen, lalu menyusunnya jadi halaman |
| **React Router** | Mengatur perpindahan antar halaman tanpa memuat ulang browser |
| **Tailwind CSS** | Mengatur warna, jarak, dan ukuran langsung di dalam kode tampilan |
| **Vite** | Alat yang menjalankan proyek saat dikembangkan dan mengemasnya saat siap dipakai |

> **Catatan cara pemasangan Tailwind:** proyek ini memuat Tailwind lewat CDN di `index.html`, bukan lewat `npm install`. Artinya Tailwind langsung aktif tanpa proses build tambahan. Untuk proyek produksi berskala besar, cara yang lebih umum adalah memasangnya lewat npm agar ukuran file lebih kecil.

### Bagian yang bekerja di belakang (backend)

| Teknologi | Fungsinya dalam proyek ini |
|---|---|
| **Express.js** | Menerima permintaan dari tampilan, memeriksa isinya, lalu menjawab |
| **PostgreSQL** | Database tempat data tugas dan mata kuliah disimpan permanen |

### Pendukung

| Alat | Fungsinya |
|---|---|
| **Git** | Merekam setiap perubahan kode |
| **GitHub** | Menyimpan proyek secara online |
| **DBeaver** | Melihat isi database secara visual |
| **VS Code** | Aplikasi untuk menulis kode |

---

## Cara Kerja Aplikasi

Alur data dari kamu (pengguna) sampai ke database:

```
   Kamu klik "Tambah Tugas"
            │
            ▼
   ┌──────────────────┐
   │  React (browser) │   Menampilkan halaman dan formulir
   └────────┬─────────┘
            │  mengirim data lewat fetch (JSON)
            ▼
   ┌──────────────────┐
   │ Express.js (API) │   Memeriksa data, menolak yang tidak valid
   └────────┬─────────┘
            │  perintah SQL
            ▼
   ┌──────────────────┐
   │   PostgreSQL     │   Menyimpan data secara permanen
   └──────────────────┘
```

**Penjelasan sederhana:** React adalah **pelayan** yang menerima pesananmu. Express adalah **kasir** yang memeriksa pesananmu benar atau tidak. PostgreSQL adalah **gudang** tempat pesanan disimpan supaya tidak hilang.

Kalau kamu menutup browser lalu membukanya lagi, datamu tetap ada — karena tersimpan di gudang, bukan di browser.

---

## Struktur Folder

```
WAD-TugasKu/
│
├── src/                        ← semua kode tampilan (frontend)
│   ├── pages/                  ← satu file = satu halaman
│   │   ├── Beranda.jsx
│   │   ├── Deadline.jsx
│   │   ├── Kalender.jsx
│   │   ├── Statistik.jsx
│   │   ├── Arsip.jsx
│   │   ├── DetailTugas.jsx
│   │   ├── TambahTugas.jsx
│   │   ├── Tips.jsx
│   │   ├── Latihan.jsx
│   │   └── NotFound.jsx
│   ├── components/             ← potongan tampilan yang dipakai berulang
│   │   ├── Layout.jsx
│   │   ├── KartuTugas.jsx
│   │   ├── DropdownMatkul.jsx
│   │   ├── DropdownWaktu.jsx
│   │   ├── AnimatedNumber.jsx
│   │   ├── Counter.jsx
│   │   └── FetchTugas.jsx
│   ├── context/                ← data yang bisa diakses semua halaman
│   │   ├── TugasContext.jsx
│   │   └── MatkulContext.jsx
│   ├── services/
│   │   └── api.js              ← penghubung ke backend (semua fetch ada di sini)
│   ├── data/
│   │   └── tugas.js            ← data contoh
│   ├── App.jsx                 ← daftar alamat halaman
│   ├── main.jsx                ← titik masuk aplikasi
│   └── style.css
│
├── server/                     ← kode backend
│   ├── index.js                ← titik masuk server
│   ├── db.js                   ← pengaturan koneksi ke PostgreSQL
│   ├── routes/
│   │   ├── tugas.js            ← endpoint untuk tugas
│   │   └── matkul.js           ← endpoint untuk mata kuliah
│   ├── lib/
│   │   └── tanggal.js          ← aturan validasi dan status otomatis
│   ├── sql/
│   │   └── schema.sql          ← cetak biru tabel database
│   └── .env.example            ← contoh isi pengaturan rahasia
│
├── .env.example                ← contoh alamat API untuk frontend
├── index.html                  ← kerangka halaman
├── vite.config.js
└── package.json                ← daftar kebutuhan dan perintah proyek
```

**Cara membacanya:** `src/` adalah bagian yang dilihat pengguna. `server/` adalah bagian yang bekerja di belakang. Dipisah supaya mudah dicari saat ada masalah — kalau tampilan bermasalah, lihat `src/`; kalau data bermasalah, lihat `server/`.

---

## Cara Menjalankan

### Yang perlu disiapkan lebih dulu

1. **Node.js** versi 18 atau lebih baru — [unduh di nodejs.org](https://nodejs.org)
2. **PostgreSQL** versi 14 atau lebih baru — [unduh di postgresql.org](https://www.postgresql.org/download/)
3. **Git** — [unduh di git-scm.com](https://git-scm.com)

Untuk memastikan sudah terpasang, buka terminal dan jalankan:

```bash
node --version
psql --version
git --version
```

Kalau ketiganya menampilkan nomor versi, kamu siap lanjut.

### Langkah 1 — Ambil kode proyek

```bash
git clone https://github.com/KyroCode-001/WAD-TugasKu.git
cd WAD-TugasKu
```

### Langkah 2 — Pasang kebutuhan frontend

```bash
npm install
```

### Langkah 3 — Pasang kebutuhan backend

```bash
cd server
npm install
cd ..
```

### Langkah 4 — Siapkan database

Buka terminal PostgreSQL, lalu buat database baru:

```sql
CREATE DATABASE tugasku;
```

Setelah itu buat tabelnya dengan menjalankan file `server/sql/schema.sql`:

```bash
psql -U postgres -d tugasku -f server/sql/schema.sql
```

> **Perhatian:** file `schema.sql` dimulai dengan perintah `DROP TABLE`. Artinya jika dijalankan ulang, **semua data lama akan terhapus** dan tabel dibuat dari nol. Jangan jalankan pada database yang sudah berisi data penting.

### Langkah 5 — Isi pengaturan rahasia

Salin file contoh menjadi file asli:

```bash
# Windows
copy server\.env.example server\.env

# macOS / Linux
cp server/.env.example server/.env
```

Lalu buka `server/.env` dan sesuaikan isinya (terutama `DB_PASSWORD`) dengan pengaturan PostgreSQL di komputermu.

### Langkah 6 — Jalankan aplikasi

```bash
npm run dev:all
```

Perintah ini menyalakan frontend dan backend sekaligus. Setelah beberapa detik, buka:

```
http://localhost:5173
```

Kalau berhasil, halaman Beranda TugasKu akan muncul.

**Kalau ingin menjalankan terpisah:**

```bash
npm run dev                  # hanya frontend
npm --prefix server run dev  # hanya backend
```

---

## Daftar Endpoint API

Ini adalah "pintu-pintu" yang bisa dipanggil oleh frontend untuk mengambil atau mengubah data. Kalau kamu tidak sedang mengembangkan aplikasi, bagian ini bisa dilewati.

| Method | Endpoint | Kegunaan |
|---|---|---|
| `GET` | `/api/health` | Memastikan server hidup |
| `GET` | `/api/tugas` | Mengambil semua tugas |
| `GET` | `/api/tugas/:id` | Mengambil satu tugas berdasarkan id |
| `POST` | `/api/tugas` | Menambah tugas baru |
| `PUT` | `/api/tugas/:id` | Mengubah tugas yang sudah ada |
| `DELETE` | `/api/tugas/:id` | Menghapus tugas |
| `GET` | `/api/matkul` | Mengambil semua mata kuliah |
| `POST` | `/api/matkul` | Menambah mata kuliah |
| `PUT` | `/api/matkul/:id` | Mengubah mata kuliah |
| `DELETE` | `/api/matkul/:id` | Menghapus mata kuliah |

**Arti method:** `GET` = ambil data, `POST` = buat baru, `PUT` = ubah, `DELETE` = hapus.

Contoh mencoba dari terminal:

```bash
curl http://localhost:3000/api/health
```

### Variabel pengaturan (.env)

| Variabel | Letak | Kegunaan |
|---|---|---|
| `VITE_API_URL` | `.env` (utama) | Alamat backend yang dipanggil frontend |
| `PORT` | `server/.env` | Port tempat server berjalan |
| `DB_HOST` | `server/.env` | Alamat komputer database |
| `DB_PORT` | `server/.env` | Port database |
| `DB_USER` | `server/.env` | Nama pengguna database |
| `DB_PASSWORD` | `server/.env` | Kata sandi database |
| `DB_NAME` | `server/.env` | Nama database |
| `CLIENT_URL` | `server/.env` | Alamat frontend yang diizinkan mengakses server |

> **Keamanan:** file `.env` berisi kata sandi dan **tidak boleh** diunggah ke GitHub. File ini sudah dikecualikan lewat `.gitignore`. Yang diunggah hanya `.env.example` berisi contoh tanpa kata sandi asli.

---

## Struktur Database

Database terdiri dari dua tabel yang saling terhubung.

**Tabel `matkul`** — daftar mata kuliah

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | angka otomatis | Penanda unik |
| `nama` | teks | Nama mata kuliah, tidak boleh sama |
| `blok` | satu huruf | Hanya boleh `A` atau `B` |

**Tabel `tugas`** — daftar tugas

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | angka otomatis | Penanda unik |
| `judul` | teks | Nama tugas |
| `matkul_id` | angka | Menunjuk ke tabel `matkul` |
| `status` | teks | Hanya boleh `berjalan`, `selesai`, atau `terlewat` |
| `deadline` | teks | Tanggal batas waktu |
| `manual` | benar/salah | Apakah status diubah manual oleh pengguna |

**Hubungan antar tabel:** satu mata kuliah bisa punya banyak tugas. Karena itu `tugas` menyimpan `matkul_id` sebagai penunjuk.

Aturan `ON DELETE RESTRICT` berarti: **mata kuliah yang masih punya tugas tidak bisa dihapus**. Ini mencegah data tugas menjadi "yatim" tanpa induk.

---

## Catatan Teknis

Dua bagian ini menunjukkan penanganan kasus yang sering terlewat. Keduanya ada di `server/lib/tanggal.js`.

### 1. Status tugas menyesuaikan deadline secara otomatis

Bayangkan kamu punya tugas berstatus **berjalan** dengan deadline 10 Desember. Hari ini tanggal 15 Desember — tugas itu seharusnya sudah **terlewat**. Tapi kalau kamu membuka aplikasi, statusnya masih "berjalan" karena tidak ada yang mengubahnya.

TugasKu menangani ini otomatis:

- Status `berjalan` berubah jadi `terlewat` jika deadline sudah lewat
- Status `terlewat` kembali jadi `berjalan` jika deadline dimajukan
- **Kecuali** pengguna sudah mengubah status secara manual — pilihan pengguna selalu diutamakan (ditandai kolom `manual`)

Tanpa aturan ini, pengguna harus mengubah status satu per satu setiap hari.

### 2. Menolak tanggal yang tidak ada

Tanggal **31 Februari** tidak ada di kalender. Tapi JavaScript punya perilaku aneh: jika diberi "31 Feb 2027", ia diam-diam menggesernya jadi **3 Maret 2027**.

Akibatnya, pengguna bisa mengira sudah menyimpan deadline 31 Februari, padahal yang tersimpan 3 Maret.

Untuk mencegahnya, setelah tanggal dibaca, aplikasi **memeriksa ulang** apakah angka hari, bulan, dan tahun hasil pembacaan masih sama dengan yang diketik. Kalau berbeda, tanggal ditolak.

### 3. Pemisahan lapisan

| Lapisan | Isi | Aturan |
|---|---|---|
| Tampilan (`src/`) | Halaman dan komponen | Tidak menyimpan data sendiri |
| Penghubung (`src/services/api.js`) | Semua permintaan ke backend | Dikumpulkan di satu file agar mudah diubah |
| Server (`server/`) | Logika dan validasi | Tidak tahu tampilan seperti apa |
| Database | Penyimpanan | Tidak tahu aplikasi apa yang memakainya |

Pemisahan ini membuat perubahan di satu bagian tidak merusak bagian lain. Misalnya, mengganti database tidak mengharuskan menulis ulang halaman.

---

## Rencana Pengembangan

Daftar ini akan diperbarui seiring proyek berjalan.

- [ ] **Deploy ke internet** — frontend ke Vercel, backend dan database ke layanan hosting
- [ ] **Sistem login** — setiap pengguna punya datanya sendiri
- [ ] **Pengujian otomatis** — memastikan fitur lama tidak rusak saat ada perubahan
- [ ] **Notifikasi deadline** — pengingat lewat email atau browser
- [ ] **Mode gelap** — tampilan gelap untuk kenyamanan mata
- [ ] **Pencarian dan filter** — mencari tugas berdasarkan kata kunci
- [ ] **Ekspor data** — menyimpan daftar tugas ke PDF atau Excel

---

## Glosarium

Istilah teknis yang muncul di README ini, dijelaskan dengan bahasa sehari-hari.

| Istilah | Arti sederhana |
|---|---|
| **Frontend** | Bagian aplikasi yang dilihat dan disentuh pengguna |
| **Backend** | Bagian aplikasi yang bekerja di belakang layar, tidak terlihat pengguna |
| **API** | Perantara yang menghubungkan frontend dan backend, seperti pelayan restoran |
| **Endpoint** | Alamat tertentu di API, misalnya `/api/tugas` |
| **Database** | Tempat penyimpanan data yang tersusun rapi, seperti lemari arsip |
| **PostgreSQL** | Salah satu jenis database yang populer |
| **SQL** | Bahasa untuk memberi perintah kepada database |
| **Tabel** | Kumpulan data berbentuk baris dan kolom, seperti spreadsheet |
| **Komponen** | Potongan tampilan yang bisa dipakai berulang, misalnya tombol atau kartu |
| **State** | Data yang sedang diingat aplikasi saat berjalan |
| **Context** | Cara membagikan data ke banyak halaman tanpa mengoper satu per satu |
| **Routing** | Mengatur perpindahan antar halaman |
| **Responsif** | Tampilan menyesuaikan ukuran layar, dari HP sampai komputer |
| **Validasi** | Pemeriksaan apakah data yang dimasukkan masuk akal |
| **Localhost** | Komputer sendiri. `localhost:5173` berarti aplikasi berjalan di komputermu, bukan di internet |
| **Deploy** | Memindahkan aplikasi dari komputer sendiri ke server internet agar bisa diakses siapa saja |
| **Repository (repo)** | Folder proyek yang dilacak perubahannya oleh Git |
| **Commit** | Rekaman satu perubahan dalam proyek |
| **Environment variable (.env)** | Pengaturan rahasia seperti kata sandi database, disimpan terpisah dari kode |
| **JSON** | Format pertukaran data yang mudah dibaca manusia dan mesin |
| **npm** | Alat untuk memasang kebutuhan proyek |

---

## Tentang Pembuat

**Muhammad Irsyad Syafei**
Mahasiswa Ilmu Komputer, Cakrawala University

- GitHub: [@KyroCode-001](https://github.com/KyroCode-001)
- LinkedIn: [muhammad-irsyad-syafei](https://www.linkedin.com/in/muhammad-irsyad-syafei-a3496642b/)
- Email: [mirsyadsyafei@gmail.com](mailto:mirsyadsyafei@gmail.com)

Proyek ini dikembangkan sebagai bagian dari pembelajaran mata kuliah Web Application Development, dimulai dari halaman HTML/CSS sederhana, lalu bermigrasi ke React, dan akhirnya ditambahkan backend Express serta database PostgreSQL.

Jika ada pertanyaan, saran, atau menemukan kesalahan, silakan buka [Issues](https://github.com/KyroCode-001/WAD-TugasKu/issues) atau hubungi lewat email.
