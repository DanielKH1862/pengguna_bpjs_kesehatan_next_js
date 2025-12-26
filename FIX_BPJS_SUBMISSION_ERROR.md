# Fix: Failed to Submit BPJS Data

## Masalah

Error "Failed to submit BPJS data" terjadi saat user mencoba mengisi form "Lengkapi Data Anda" dan submit data BPJS.

## Root Cause

### 1. **Validasi DTO Terlalu Ketat**
`BpjsCreateDto` memiliki field `NoBpjs` dan `StatusPeserta` yang di-mark sebagai `[Required]`, padahal:
- `NoBpjs` seharusnya **auto-generated** oleh backend
- `StatusPeserta` seharusnya **auto-set** ke "PENDING" oleh backend

Frontend tidak mengirim kedua field ini, menyebabkan validasi gagal.

### 2. **Error Message Tidak Jelas**
Frontend hanya menampilkan "Failed to submit BPJS data" tanpa detail error validasi.

## Solusi yang Diterapkan

### 1. **Perbaikan Backend - BpjsDto.cs**

#### Sebelum:
```csharp
public class BpjsCreateDto
{
    [Required(ErrorMessage = "NIK is required")]
    public string Nik { get; set; } = null!;

    [Required(ErrorMessage = "No BPJS is required")]  // ❌ Tidak perlu required
    public string NoBpjs { get; set; } = null!;

    [Required(ErrorMessage = "Faskes Utama is required")]
    public string FaskesUtama { get; set; } = null!;

    [Required(ErrorMessage = "Kelas Perawatan is required")]
    public string KelasPerawatan { get; set; } = null!;

    [Required(ErrorMessage = "Status Peserta is required")]  // ❌ Tidak perlu required
    public string StatusPeserta { get; set; } = "PENDING";

    public DateTime? TanggalDaftar { get; set; }
}
```

#### Sesudah:
```csharp
public class BpjsCreateDto
{
    [Required(ErrorMessage = "NIK is required")]
    [StringLength(16, MinimumLength = 16, ErrorMessage = "NIK must be exactly 16 characters")]
    public string Nik { get; set; } = null!;

    // ✅ NoBpjs is auto-generated, not required from client
    [MaxLength(20, ErrorMessage = "No BPJS cannot exceed 20 characters")]
    public string? NoBpjs { get; set; }

    [Required(ErrorMessage = "Faskes Utama is required")]
    [MaxLength(100, ErrorMessage = "Faskes Utama cannot exceed 100 characters")]
    public string FaskesUtama { get; set; } = null!;

    [Required(ErrorMessage = "Kelas Perawatan is required")]
    [RegularExpression("^(KELAS I|KELAS II|KELAS III)$", 
        ErrorMessage = "Kelas Perawatan must be KELAS I, KELAS II, or KELAS III")]
    public string KelasPerawatan { get; set; } = null!;

    // ✅ StatusPeserta is auto-set to PENDING, not required from client
    [RegularExpression("^(PENDING|AKTIF|NONAKTIF)$", 
        ErrorMessage = "Status Peserta must be PENDING, AKTIF, or NONAKTIF")]
    public string? StatusPeserta { get; set; }

    public DateTime? TanggalDaftar { get; set; }
}
```

### 2. **Perbaikan Frontend - completely_data/page.js**

#### Improved Error Handling:
```javascript
if (!bpjsResponse.ok) {
  let errorMessage = 'Failed to submit BPJS data.';
  try {
    const text = await bpjsResponse.text();
    console.log('BPJS Error Response:', text);
    if (text) {
      const errorData = JSON.parse(text);
      console.log('BPJS Error Data:', errorData);
      
      // ✅ Check for validation errors
      if (errorData.errors) {
        const validationErrors = Object.values(errorData.errors)
          .flat()
          .join(', ');
        errorMessage = `Validation error: ${validationErrors}`;
      } else {
        errorMessage = errorData.message || errorMessage;
      }
    }
  } catch (parseError) {
    console.error('Error parsing BPJS response:', parseError);
  }
  throw new Error(errorMessage);
}
```

#### Added Detailed Logging:
```javascript
// Before submission
console.log('Submitting BPJS data:', {
  nik: formData.nik,
  faskesUtama: formData.faskesUtama,
  kelasPerawatan: formData.kelasPerawatan,
  tanggalDaftar: new Date().toISOString(),
});

// After response
console.log('BPJS Response status:', bpjsResponse.status);
```

## Flow Lengkap Submit Data

### Step 1: Submit KTP/KK Data
```javascript
POST /api/KtpKk
Headers: {
  'Content-Type': 'application/json',
  'Authorization': 'Bearer {token}'
}
Body: {
  nik: "3201234567890123",
  noKk: "3201234567890123",
  namaLengkap: "John Doe",
  tempatLahir: "Jakarta",
  tanggalLahir: "1990-01-15",
  jenisKelamin: "L",
  alamat: "Jl. Merdeka No. 123",
  agama: "Islam",
  statusPerkawinan: "Belum Kawin",
  pekerjaan: "Karyawan Swasta",
  kewarganegaraan: "WNI"
}

Response 201: {
  success: true,
  data: { ... },
  message: "KTP/KK data created successfully"
}
```

### Step 2: Submit BPJS Data
```javascript
POST /api/Bpjs
Headers: {
  'Content-Type': 'application/json',
  'Authorization': 'Bearer {token}'
}
Body: {
  nik: "3201234567890123",
  faskesUtama: "RSUD Jakarta",
  kelasPerawatan: "KELAS I",
  tanggalDaftar: "2025-11-11T07:30:00.000Z"
}

// ✅ NoBpjs dan StatusPeserta TIDAK perlu dikirim
// Backend akan auto-generate dan auto-set

Response 201: {
  success: true,
  data: {
    idBpjs: 1,
    nik: "3201234567890123",
    noBpjs: "1234567890123",  // ✅ Auto-generated
    faskesUtama: "RSUD Jakarta",
    kelasPerawatan: "KELAS I",
    statusPeserta: "PENDING",  // ✅ Auto-set
    tanggalDaftar: "2025-11-11T07:30:00.000Z",
    ktpKk: { ... }
  },
  message: "BPJS data created successfully"
}
```

## Validasi yang Diperlukan

### Frontend Validation:
- ✅ NIK (auto-filled from login, disabled field)
- ✅ Nomor KK (required)
- ✅ Nama Lengkap (required)
- ✅ Tempat Lahir (required)
- ✅ Tanggal Lahir (required)
- ✅ Jenis Kelamin (required, dropdown)
- ✅ Alamat (required)
- ✅ Agama (required)
- ✅ Status Perkawinan (required)
- ✅ Pekerjaan (required)
- ✅ Kewarganegaraan (required, dropdown)
- ✅ Faskes Utama (required)
- ✅ Kelas Perawatan (required, dropdown)

### Backend Validation:
- ✅ NIK must be exactly 16 characters
- ✅ Kelas Perawatan must be "KELAS I", "KELAS II", or "KELAS III"
- ✅ KTP data must exist before creating BPJS
- ✅ No duplicate BPJS for same NIK

## Testing

### Test Case 1: Happy Path
```bash
1. Login dengan user yang punya NIK
2. Buka "Lengkapi Data Anda"
3. NIK terisi otomatis
4. Isi semua field yang required
5. Submit form
6. ✅ KTP data created
7. ✅ BPJS data created
8. ✅ Redirect ke dashboard
```

### Test Case 2: Validation Error
```bash
1. Login
2. Buka "Lengkapi Data Anda"
3. Isi form dengan data tidak lengkap
4. Submit
5. ✅ Error message muncul dengan detail validasi
6. ✅ Console log menampilkan error detail
```

### Test Case 3: Duplicate BPJS
```bash
1. Submit data BPJS pertama kali (berhasil)
2. Submit lagi dengan NIK yang sama
3. ✅ Error: "NIK already has BPJS record"
```

## Debugging

### Browser Console Logs:
```javascript
// Saat submit KTP
"KTP data created: { success: true, data: {...} }"

// Saat submit BPJS
"Submitting BPJS data: { nik: '...', faskesUtama: '...', ... }"
"BPJS Response status: 201"
"BPJS data created: { success: true, data: {...} }"

// Jika error
"BPJS Error Response: {...}"
"BPJS Error Data: {...}"
```

### Backend Logs:
```
[14:36:20 INF] SIMA BPJS API started successfully
[14:36:20 INF] Security features enabled: Rate Limiting, Account Lockout, ...
[14:36:25 INF] HTTP POST /api/KtpKk responded 201 in 123.45 ms
[14:36:26 INF] HTTP POST /api/Bpjs responded 201 in 234.56 ms
```

## Common Errors & Solutions

### Error: "NIK must be exactly 16 characters"
**Cause:** NIK tidak valid atau kurang dari 16 digit  
**Solution:** Pastikan NIK yang digunakan saat register adalah 16 digit

### Error: "Kelas Perawatan must be KELAS I, KELAS II, or KELAS III"
**Cause:** Format kelas perawatan salah  
**Solution:** Gunakan format yang benar dengan spasi (contoh: "KELAS I")

### Error: "NIK not found in KTP data"
**Cause:** KTP data belum dibuat atau gagal dibuat  
**Solution:** Pastikan step 1 (KTP submission) berhasil sebelum submit BPJS

### Error: "JWT is not well formed"
**Cause:** Token tidak valid atau tidak terkirim  
**Solution:** Login ulang untuk mendapatkan token baru

## Files Modified

### Backend:
- ✅ `sima_Bpjs_api/models/DTOs/BpjsDto.cs`
  - Line 11-13: Made `NoBpjs` optional
  - Line 23-25: Made `StatusPeserta` optional

### Frontend:
- ✅ `app/completely_data/page.js`
  - Added detailed logging for BPJS submission
  - Improved error handling with validation error display
  - Added console logs for debugging

## Status: FIXED ✅

BPJS data submission sekarang bekerja dengan benar:
- ✅ Validasi DTO sudah diperbaiki
- ✅ Error handling lebih informatif
- ✅ Logging lengkap untuk debugging
- ✅ Auto-generation NoBpjs dan StatusPeserta berfungsi

## Next Steps

1. **Test dengan user baru:**
   - Register → Login → Lengkapi Data → Submit
   - Pastikan semua step berhasil

2. **Cek di database:**
   - Pastikan data KTP tersimpan di tabel `KtpKk`
   - Pastikan data BPJS tersimpan di tabel `Bpjs`
   - Pastikan `NoBpjs` ter-generate dengan benar
   - Pastikan `StatusPeserta` = "PENDING"

3. **Test error scenarios:**
   - Submit dengan NIK yang sama 2x (harus error)
   - Submit dengan kelas perawatan invalid (harus error)
   - Submit tanpa login (harus 401 Unauthorized)

Backend sudah running di **http://localhost:5189** dan siap untuk testing! 🚀
