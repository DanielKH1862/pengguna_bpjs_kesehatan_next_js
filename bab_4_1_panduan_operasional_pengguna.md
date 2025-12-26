# BAB 4: IMPLEMENTASI DAN PENGUJIAN SISTEM

## 4.1 Panduan Operasional Sistem Pengguna Next.js UI

Implementasi antarmuka pengguna pada aplikasi BPJS Kesehatan yang berbasis Next.js dirancang untuk memfasilitasi kemudahan akses layanan kesehatan melalui serangkaian tampilan yang responsif dan user-friendly. Sebagai pengguna sistem, peserta BPJS dapat melakukan pendaftaran akun, melengkapi data kependudukan, hingga mengakses kartu BPJS digital secara mandiri.

---

### 1. Tampilan Register (Pendaftaran Akun)

**(Gambar 4.1.1 - Tampilan Halaman Register Step 1)**

Halaman registrasi menggunakan sistem multi-step form yang terdiri dari 3 tahap untuk memastikan kelengkapan data:

#### **Step 1: Personal Information (Informasi Pribadi)**
- **NIK (Nomor Induk Kependudukan)**: Pengguna wajib memasukkan NIK 16 digit. Sistem terintegrasi dengan API KTP eksternal (`https://ktp.chasouluix.biz.id/api/ktp/all`) yang akan melakukan auto-fill data secara otomatis jika NIK ditemukan.
- **Full Name (Nama Lengkap)**: Terisi otomatis dari database KTP atau dapat diisi manual.
- **Date of Birth (Tanggal Lahir)**: Terisi otomatis atau input manual dengan format date picker.
- **Indikator Status**: Sistem menampilkan status pencarian KTP dengan warna hijau (✓ Data ditemukan) atau kuning (⚠ NIK tidak ditemukan).

**(Gambar 4.1.2 - Tampilan Halaman Register Step 2)**

#### **Step 2: Contact Information (Informasi Kontak)**
- **Email Address**: Alamat email aktif untuk notifikasi sistem.
- **Phone Number**: Nomor telepon aktif sebagai alternatif verifikasi.
- Validasi: Minimal salah satu dari email atau nomor telepon harus diisi.

**(Gambar 4.1.3 - Tampilan Halaman Register Step 3)**

#### **Step 3: Account Details (Detail Akun)**
- **Password**: Input password dengan fitur toggle visibility (ikon mata).
- **Confirm Password**: Konfirmasi password untuk validasi kesesuaian.
- **Google reCAPTCHA v2**: Widget keamanan untuk mencegah serangan bot.
- **Integrasi Backend**: Data dikirim ke endpoint `POST /api/Auth/register` dengan payload termasuk `captchaToken` untuk verifikasi server-side.

**Fitur Keamanan:**
- Validasi client-side untuk setiap step sebelum melanjutkan.
- Token reCAPTCHA akan di-reset otomatis jika terjadi error.
- Setelah registrasi berhasil, pengguna akan diarahkan ke halaman login.

---

### 2. Tampilan Login (Masuk Sistem)

**(Gambar 4.1.4 - Tampilan Halaman Login)**

Halaman login merupakan entry point utama yang mengimplementasikan protokol keamanan tingkat tinggi:

- **Mekanisme Autentikasi Multi-Input**: Pengguna dapat masuk menggunakan Email, Nomor Telepon, atau Nama Lengkap yang terdaftar, diikuti dengan Password.
- **Password Visibility Toggle**: Fitur toggle (👁️/🙈) untuk menampilkan atau menyembunyikan password saat input.
- **Google reCAPTCHA v2**: Widget keamanan wajib diselesaikan sebelum submit form.
- **Integrasi JWT Authentication**: Sistem menggunakan `authService` untuk komunikasi dengan backend API. Setelah login berhasil, token dan data user (username, role, NIK) disimpan dalam AuthContext.
- **Navigasi Tambahan**:
  - Tautan "Register" untuk pendaftaran akun baru.
  - Tautan "Forgot Password?" untuk pemulihan akun.

---

### 3. Tampilan Dashboard Pengguna

**(Gambar 4.1.5 - Tampilan Dashboard Pengguna)**

Dashboard berfungsi sebagai pusat navigasi utama setelah login berhasil:

- **Welcome Message**: Menampilkan nama pengguna yang sedang aktif.
- **Visual Banner**: Gambar/infografis BPJS Kesehatan.
- **Action Buttons**:
  - **"Lengkapi Data"**: Navigasi ke halaman `/completely_data` untuk melengkapi data KTP/KK dan BPJS.
  - **"Lihat Kartu BPJS"**: Navigasi ke halaman `/bpjs_card` untuk melihat kartu digital.
- **Session Management**: Jika tidak ada data user di localStorage, sistem akan redirect otomatis ke halaman login.

---

### 4. Tampilan Lengkapi Data (Completely Data)

**(Gambar 4.1.6 - Tampilan Form Lengkapi Data)**

Halaman ini dirancang untuk mengumpulkan data lengkap peserta dalam dua kategori:

#### **Fieldset 1: Data KTP & KK**
| Field | Keterangan |
|-------|------------|
| NIK | Terisi otomatis (disabled) dari sesi login |
| Nomor KK | Input manual 16 digit |
| Nama Lengkap | Auto-fill dari API KTP |
| Tempat Lahir | Auto-fill dari API KTP |
| Tanggal Lahir | Auto-fill dari API KTP (date picker) |
| Jenis Kelamin | Dropdown: Laki-laki / Perempuan |
| Alamat | Textarea, auto-fill dari API KTP |
| Agama | Auto-fill dari API KTP |
| Status Perkawinan | Auto-fill dari API KTP |
| Pekerjaan | Auto-fill dari API KTP |
| Kewarganegaraan | Dropdown: WNI / WNA |

#### **Fieldset 2: Data BPJS**
| Field | Keterangan |
|-------|------------|
| Faskes Utama | Fasilitas Kesehatan Tingkat Pertama pilihan pengguna |
| Kelas Perawatan | Dropdown: Kelas I / Kelas II / Kelas III |

**Proses Penyimpanan:**
1. Data KTP/KK dikirim ke `POST /api/KtpKk` dengan Authorization header (Bearer Token).
2. Jika berhasil, data BPJS dikirim ke `POST /api/Bpjs` dengan tanggal pendaftaran otomatis.
3. Setelah kedua proses berhasil, pengguna diarahkan ke Dashboard.

**Integrasi API KTP Eksternal:**
- Sistem secara otomatis mengambil data dari `https://ktp.chasouluix.biz.id/api/ktp/all` berdasarkan NIK user yang login.
- Data yang ditemukan akan mengisi form secara otomatis untuk mempercepat proses input.

---

### 5. Tampilan Tambah Anggota BPJS (Add BPJS Member)

**(Gambar 4.1.7 - Tampilan Form Tambah Anggota BPJS)**

Fitur multi-step form dengan 5 tahap untuk mendaftarkan anggota keluarga baru:

| Step | Nama Tahap | Komponen | Fungsi |
|------|------------|----------|--------|
| 1 | Pilih Jenis Peserta | `ParticipantTypeSelection` | Memilih tipe peserta (mandiri/keluarga) |
| 2 | Isi Data Diri | `PersonalInformation` | Input NIK, nama lengkap, tanggal lahir |
| 3 | Pilih Faskes | `FaskesSelection` | Memilih fasilitas kesehatan tingkat pertama |
| 4 | Pilih Kelas | `PaymentClassSelection` | Memilih kelas perawatan (I/II/III) |
| 5 | Konfirmasi | `ReviewAndConfirmation` | Review dan konfirmasi semua data |
| 6 | Sukses | `SuccessScreen` | Tampilan konfirmasi pendaftaran berhasil |

**Komponen Pendukung:**
- **ProgressBar**: Menampilkan indikator visual progress dengan highlight pada step aktif.
- **Navigation Buttons**: Tombol "Previous" dan "Next" untuk navigasi antar step.

---

### 6. Tampilan Kartu BPJS (Get Card)

**(Gambar 4.1.8 - Tampilan Kartu BPJS Digital)**

Halaman ini menampilkan kartu BPJS digital resmi dengan format Kartu Indonesia Sehat (KIS):

**Struktur Kartu:**

```
┌─────────────────────────────────────────────────────┐
│  [Logo BPJS]     KARTU INDONESIA SEHAT              │
├─────────────────────────────────────────────────────┤
│  No. Kartu    : [Nomor BPJS]                        │
│  Nama         : [Nama Lengkap dari KTP/KK]          │
│  Tgl. Lahir   : [Format dd/mm/yyyy]                 │
│  NIK          : [16 digit NIK]                      │
│  Faskes Tk. I : [Nama Faskes Utama]                 │
│  Kelas Rawat  : [Kelas I/II/III]                    │
│  Status       : [AKTIF/PENDING] (dengan warna)      │
├─────────────────────────────────────────────────────┤
│     "Dengan Gotong Royong, Semua Tertolong"         │
└─────────────────────────────────────────────────────┘
```

**Fitur Teknis:**
- **Data Loading**: Menggunakan `bpjsService.getByNik(user.nik)` untuk mengambil data BPJS berdasarkan NIK user yang login.
- **Data Relasi**: Menampilkan data dari tabel BPJS yang ter-relasi dengan data KTP/KK (`bpjsData.ktpKk`).
- **Status Indicator**: Warna berbeda untuk status AKTIF (hijau) dan status lainnya.
- **Print Ready**: Menggunakan library `react-to-print` dengan `useRef` untuk fitur cetak kartu.
- **Error Handling**:
  - Jika belum login: "Anda harus login untuk melihat kartu BPJS."
  - Jika data tidak ditemukan: "Data BPJS tidak ditemukan. Silakan lengkapi data Anda terlebih dahulu."
  - Jika KTP/KK tidak ada: "Data KTP/KK tidak ditemukan untuk kartu BPJS ini."

---

### Diagram Alur Sistem Pengguna

```mermaid
flowchart TD
    A[Start] --> B[/Halaman Register/]
    B --> C{NIK Valid?}
    C -->|Ya| D[Auto-fill dari API KTP]
    C -->|Tidak| E[Input Manual]
    D --> F[Isi Contact Info]
    E --> F
    F --> G[Buat Password + reCAPTCHA]
    G --> H[Submit Registrasi]
    H --> I[/Halaman Login/]
    I --> J{Login Berhasil?}
    J -->|Tidak| I
    J -->|Ya| K[/Dashboard/]
    K --> L{Pilih Aksi}
    L -->|Lengkapi Data| M[/Form Completely Data/]
    L -->|Lihat Kartu| N{Data BPJS Ada?}
    L -->|Tambah Anggota| O[/Form Add BPJS/]
    M --> P[Submit KTP/KK & BPJS]
    P --> K
    N -->|Ya| Q[/Tampilan Kartu BPJS/]
    N -->|Tidak| R[Pesan Error]
    R --> M
    O --> S[5-Step Form]
    S --> T[Konfirmasi & Sukses]
    T --> K
    Q --> U[End]
```

---

### Ringkasan Fitur Keamanan Sistem

| Fitur | Implementasi |
|-------|--------------|
| Autentikasi | JWT Token disimpan di localStorage |
| CAPTCHA | Google reCAPTCHA v2 pada login & register |
| Session Management | AuthContext dengan React Context API |
| Input Validation | Client-side validation setiap form step |
| Password Security | Toggle visibility, confirmation matching |
| API Protection | Bearer Token di Authorization header |
| Auto-logout | Redirect ke login jika session tidak valid |
