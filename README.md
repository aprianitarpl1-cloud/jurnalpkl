# Jurnal PKL

Jurnal PKL merupakan aplikasi berbasis web untuk pencatatan kegiatan Praktik Kerja Lapangan (PKL) secara digital. Aplikasi ini dibuat untuk memudahkan murid mencatat kegiatan harian, kompetensi yang diperoleh, dan durasi pekerjaan tanpa menggunakan buku jurnal manual.

Murid dapat mengajukan jurnal dan melihat status pemeriksaan. Admin atau pembimbing dapat mengelola data siswa serta memeriksa jurnal yang diajukan, kemudian memberikan persetujuan atau meminta revisi.

## Informasi Aplikasi

| Keterangan | Informasi |
|---|---|
| Nama aplikasi | Jurnal PKL |
| Framework | Next.js 16 |
| Bahasa pemrograman | TypeScript |
| Database | Supabase (PostgreSQL) |
| Styling | Tailwind CSS |
| Repository GitHub | https://github.com/aprianitarpl1-cloud/jurnalpkl |
| Deployment | Vercel |
| URL aplikasi | https://jurnalpkl-sage.vercel.app/ |

## 1. Cara Menjalankan Aplikasi di Laptop

### Persyaratan

Sebelum menjalankan aplikasi, pastikan sudah memasang:

- Node.js
- npm
- Git
- Akun dan project Supabase

### Langkah instalasi

**1. Clone repository**

```bash
git clone https://github.com/aprianitarpl1-cloud/jurnalpkl.git
cd jurnalpkl
```

**2. Install dependencies**

```bash
npm install
```

**3. Konfigurasi environment variables**

Buat file `.env.local` pada folder utama proyek.

Tambahkan nama variabel lingkungan berikut:

```env
PUBLIC_SUPABASE_URL=
SUPABASE_SECRET_KEY=
SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=
```

Keterangan:

| Variabel | Fungsi |
|---|---|
| `PUBLIC_SUPABASE_URL` | URL project Supabase yang digunakan pada sisi server. |
| `SUPABASE_SECRET_KEY` | Secret key untuk operasi database dari server. |
| `SUPABASE_URL` | URL project Supabase untuk Supabase client. |
| `SUPABASE_PUBLISHABLE_KEY` | Publishable key untuk akses Supabase client. |

Nilai variabel diisi sesuai konfigurasi project Supabase.

**Penting:** File `.env.local` tidak boleh diunggah ke GitHub. Secret key hanya boleh digunakan pada sisi server dan tidak boleh dikirim ke browser.

**4. Menyiapkan database**

Buka SQL Editor pada project Supabase, kemudian jalankan SQL untuk membuat tabel, constraint, dan kebijakan Row Level Security (RLS) sesuai struktur database aplikasi.

Pastikan tabel dan kebijakan akses sudah tersedia sebelum menjalankan aplikasi.

**5. Menjalankan aplikasi**

```bash
npm run dev
```

Buka browser dan akses:

```text
http://localhost:3000
```

### Perintah pemeriksaan

Untuk memeriksa kualitas kode dan hasil build:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## 2. Daftar Halaman dan Fungsinya

| Halaman | Fungsi |
|---|---|
| `/` | Menampilkan halaman utama dan informasi aplikasi Jurnal PKL. |
| `/login` | Menyediakan halaman login. |
| `/masuk` | Menyediakan alur masuk pengguna. |
| `/jurnal` | Menampilkan daftar jurnal PKL milik pengguna. |
| `/jurnal/baru` | Menyediakan formulir untuk membuat jurnal PKL baru. |
| `/jurnal/[id]/ubah` | Mengubah jurnal berdasarkan ID jurnal. |
| `/admin` | Menampilkan halaman administrasi untuk mengelola dan memeriksa jurnal. |
| `/admin/siswa` | Mengelola data siswa yang menggunakan aplikasi. |

## 3. Aturan Bisnis dan Alur Aplikasi

### A. Aturan pencatatan jurnal

- Murid mengisi jurnal kegiatan PKL melalui formulir digital.
- Jurnal berisi informasi tanggal, kegiatan, kompetensi, dan durasi pekerjaan.
- Setiap jurnal yang diajukan memiliki status pemeriksaan.
- Murid dapat melihat status jurnal yang sudah diajukan.
- Murid dapat memperbaiki jurnal apabila diminta melakukan revisi.

### B. Aturan pengelolaan jurnal

Jurnal memiliki tiga status utama:

| Status | Keterangan |
|---|---|
| Diajukan | Jurnal sudah dikirim dan menunggu pemeriksaan. |
| Disetujui | Jurnal sudah diperiksa dan diterima oleh admin atau pembimbing. |
| Revisi | Jurnal perlu diperbaiki sesuai catatan pemeriksaan. |

### C. Alur penggunaan aplikasi

**1. Alur murid**

1. Murid membuka aplikasi Jurnal PKL.
2. Murid masuk menggunakan akun atau identitas yang disediakan.
3. Murid membuka halaman jurnal.
4. Murid mengisi kegiatan PKL, kompetensi, tanggal, dan durasi.
5. Murid mengirim jurnal.
6. Jurnal masuk ke daftar pemeriksaan.
7. Murid melihat status jurnal.
8. Jika jurnal berstatus revisi, murid melakukan perbaikan sesuai catatan.

**2. Alur admin atau pembimbing**

1. Admin masuk ke halaman administrasi.
2. Admin melihat daftar jurnal yang diajukan.
3. Admin memeriksa isi jurnal.
4. Admin menyetujui jurnal atau meminta revisi.
5. Status jurnal diperbarui.
6. Murid dapat melihat hasil pemeriksaan melalui halaman jurnal.

### D. Lapisan penerapan aturan

| Lapisan | Tanggung Jawab |
|---|---|
| Client | Menampilkan formulir, validasi awal input, dan informasi status jurnal. |
| Server | Memproses pengajuan jurnal, validasi data, autentikasi, dan pengelolaan status jurnal. |
| Database | Menyimpan data siswa dan jurnal serta menerapkan constraint dan kebijakan akses RLS. |

## 4. Keamanan Aplikasi

### A. Penggunaan Supabase Key

Aplikasi menggunakan dua jenis key:

**Publishable Key**

- Digunakan untuk koneksi Supabase client.
- Digunakan untuk akses yang diizinkan oleh kebijakan RLS.
- Bukan pengganti autentikasi dan otorisasi pengguna.

**Secret Key**

- Digunakan hanya pada sisi server.
- Digunakan untuk operasi database yang membutuhkan hak akses server.
- Tidak boleh digunakan pada komponen client atau dikirim ke browser.

### B. Row Level Security (RLS)

Row Level Security digunakan untuk mengatur hak akses terhadap data pada database Supabase.

Penerapan RLS bertujuan untuk:

- Membatasi akses pengguna terhadap data yang tidak menjadi haknya.
- Melindungi data jurnal dan identitas siswa.
- Mengatur operasi baca, tambah, ubah, dan hapus berdasarkan kebijakan database.
- Mencegah akses langsung yang tidak diizinkan melalui Supabase client.

### C. Keamanan Admin dan Pengguna

- Halaman administrasi digunakan untuk pengelolaan data dan pemeriksaan jurnal.
- Proses autentikasi dilakukan melalui sisi server.
- Akses ke fitur administrasi harus melalui pemeriksaan hak akses.
- Data penting tidak boleh ditampilkan kepada pengguna yang tidak berwenang.

### D. Perlindungan Environment Variables

File `.env.local` tidak disimpan dalam repository GitHub.

Variabel rahasia disimpan melalui konfigurasi environment pada Vercel atau file lokal yang tidak diunggah ke repository.

## 5. Masalah yang Ditemui dan Penyelesaiannya

### Masalah: Struktur route dinamis halaman ubah jurnal

**Gejala:**

Route halaman ubah jurnal terbaca sebagai `/jurnal/id/ubah`, bukan `/jurnal/[id]/ubah`.

**Penyebab:**

Nama folder `id` dibuat sebagai folder biasa sehingga Next.js tidak mengenalinya sebagai parameter dinamis.

**Penyelesaian:**

Menggunakan nama folder `[id]` agar Next.js mengenali ID jurnal sebagai parameter dinamis.

Struktur yang benar:

```text
app/
└── jurnal/
    ├── baru/
    └── [id]/
        └── ubah/
            └── page.tsx
```

Dengan struktur tersebut, setiap jurnal dapat diakses berdasarkan ID masing-masing.

## 6. Pengujian Aplikasi

Pemeriksaan aplikasi dilakukan menggunakan beberapa perintah berikut:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Build aplikasi berhasil dijalankan menggunakan Next.js 16.4.6.

Route yang terdeteksi pada hasil build:

- `/`
- `/admin`
- `/admin/siswa`
- `/jurnal`
- `/jurnal/baru`
- `/jurnal/[id]/ubah`
- `/login`
- `/masuk`

Pemeriksaan lint juga dilakukan untuk mengetahui kesalahan dan peringatan pada kode program.

## 7. Deployment

Aplikasi Jurnal PKL telah dipublikasikan menggunakan Vercel.

**Alamat aplikasi:**

https://jurnalpkl-sage.vercel.app/

Environment variables untuk koneksi Supabase dikonfigurasi melalui pengaturan project Vercel.

## 8. Repository GitHub

Source code aplikasi dapat dilihat melalui repository berikut:

https://github.com/aprianitarpl1-cloud/jurnalpkl

## 9. Struktur Folder Proyek

Gambaran struktur folder utama aplikasi:

```text
jurnalpkl/
├── app/
│   ├── actions/
│   ├── admin/
│   │   └── siswa/
│   ├── jurnal/
│   │   ├── baru/
│   │   └── [id]/
│   │       └── ubah/
│   ├── login/
│   ├── masuk/
│   ├── layout.tsx
│   └── page.tsx
├── components/
├── lib/
├── public/
├── .env.local
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

# ADMIN PASSWORD 
Admin123

# KODE SISWA
PKL-TEST1