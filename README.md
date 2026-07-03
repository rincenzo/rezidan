# Sistem Reservasi Ruang & Fasilitas

Aplikasi web untuk mengelola dan memesan ruang/fasilitas (ruang rapat, lapangan,
aula, dll). Dibuat untuk Tugas UAS Pemrograman Web.

## Fitur

- **Fasilitas (CRUD)** — admin dapat menambah, melihat, mengubah, dan menghapus data fasilitas.
- **Reservasi (CRUD)** — pengguna mengajukan reservasi pada fasilitas tertentu; admin dapat melihat,
  mengubah status (setujui/tolak), mengedit, dan menghapus reservasi.
- **Deteksi bentrok jadwal** — sistem menolak reservasi baru jika jam yang diminta tumpang tindih
  dengan reservasi lain yang belum ditolak pada fasilitas & tanggal yang sama.
- **Halaman publik** untuk menjelajahi fasilitas dan mengajukan reservasi.
- **Panel admin** untuk mengelola fasilitas dan buku reservasi.

## Teknologi

- **Next.js 14** (App Router) — frontend sekaligus backend (API Routes)
- **Supabase** (PostgreSQL) — database & hosting backend
- **CSS murni** (tanpa framework CSS) — custom design system
- **Vercel** — hosting/deployment

## Arsitektur Singkat

```
Browser (React Client Components)
        │  fetch()
        ▼
Next.js API Routes (/app/api/...)   ← backend, jalan di server
        │  @supabase/supabase-js
        ▼
Supabase PostgreSQL (tabel facilities, reservations)
```

Setiap aksi CRUD di frontend memanggil API Route lewat `fetch()`, API Route lalu
berkomunikasi dengan Supabase menggunakan `lib/supabaseClient.js`.

## Struktur Folder

```
app/
  page.js                        # Beranda: daftar fasilitas (Read)
  facilities/
    page.js                      # Admin: daftar fasilitas + tombol edit/hapus
    new/page.js                  # Admin: form tambah fasilitas (Create)
    [id]/page.js                 # Detail fasilitas + form reservasi (Create reservasi)
    [id]/edit/page.js            # Admin: form edit fasilitas (Update)
  reservations/
    page.js                      # Admin: buku reservasi, setujui/tolak/hapus
    [id]/edit/page.js            # Admin: form edit reservasi (Update)
  api/
    facilities/route.js          # GET (list), POST (create)
    facilities/[id]/route.js     # GET, PUT (update), DELETE
    reservations/route.js        # GET (list, bisa difilter facility_id), POST (create + cek bentrok)
    reservations/[id]/route.js   # GET, PUT (update/ubah status), DELETE
lib/supabaseClient.js            # Koneksi ke Supabase
supabase/schema.sql              # Skema database + data contoh
```

## Cara Menjalankan di Lokal

### 1. Buat project Supabase
1. Daftar/masuk di https://supabase.com
2. Buat project baru (gratis)
3. Buka **SQL Editor**, tempel isi file `supabase/schema.sql`, lalu jalankan (Run)
4. Buka **Project Settings > API**, salin `Project URL` dan `anon public key`

### 2. Konfigurasi environment
```bash
cp .env.local.example .env.local
```
Isi `.env.local` dengan URL dan anon key dari Supabase:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxxxxxxxxxxxxx
```

### 3. Install dependency & jalankan
```bash
npm install
npm run dev
```
Buka http://localhost:3000

## Cara Deploy ke Vercel

1. Push project ini ke repository GitHub (lihat langkah di bawah)
2. Buka https://vercel.com, login pakai akun GitHub
3. Klik **Add New Project**, pilih repository ini
4. Pada bagian **Environment Variables**, tambahkan:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Klik **Deploy**, tunggu proses build selesai
6. Aplikasi akan dapat diakses lewat URL `https://nama-project.vercel.app`

## Cara Push ke GitHub

```bash
cd reservasi-fasilitas
git init
git add .
git commit -m "Initial commit: Sistem Reservasi Ruang & Fasilitas"
git branch -M main
git remote add origin https://github.com/USERNAME/reservasi-fasilitas.git
git push -u origin main
```
> `.env.local` sudah masuk `.gitignore` sehingga tidak ikut ter-upload — aman.

## Panduan Alur Presentasi (untuk video UAS)

1. **Latar belakang & tujuan** — jelaskan masalah manual booking ruang (bentrok jadwal,
   tidak ada pencatatan) dan bagaimana aplikasi ini menyelesaikannya.
2. **Tools & arsitektur** — tunjukkan diagram arsitektur di atas, jelaskan kenapa
   Next.js + Supabase dipilih (satu platform, gratis, mudah deploy).
3. **Demo fitur CRUD**:
   - Buka `/facilities` → tambah fasilitas baru (**Create**)
   - Buka `/` → lihat fasilitas muncul (**Read**)
   - Buka detail fasilitas, ajukan reservasi (**Create** di tabel reservations)
   - Buka `/reservations` → ubah status jadi "Disetujui" (**Update**)
   - Edit salah satu fasilitas (**Update**)
   - Hapus satu reservasi/fasilitas (**Delete**)
4. **Tunjukkan deployment** — buka URL Vercel di browser, ulangi salah satu alur CRUD di sana.
5. **Tunjukkan repository GitHub** — perlihatkan struktur folder dan riwayat commit.

## Catatan

Row Level Security (RLS) pada Supabase diaktifkan dengan policy "allow all" agar
anon key bisa melakukan CRUD langsung — ini cukup untuk kebutuhan tugas kuliah.
Untuk aplikasi production sungguhan, sebaiknya tambahkan autentikasi admin dan
policy RLS yang lebih ketat.
