# 🧪 Quick Testing Guide - Lengkapi Data User

## 🚀 Quick Start

### 1. Start Backend
```bash
cd sima_Bpjs_api
dotnet run
```
**Expected:** Server running on http://localhost:5189

### 2. Start Frontend
```bash
npm run dev
```
**Expected:** Next.js running on http://localhost:3000

---

## ✅ Test Scenario: Happy Path

### Step 1: Register User Baru
```
URL: http://localhost:3000/register

Data:
- NIK: 3201234567890123 (16 digit)
- Username: test_user
- Date of Birth: 1990-01-15
- Email: test@example.com
- Phone: 081234567890
- Password: Test@123456

Expected:
✅ Registration successful
✅ Redirect to /login
```

### Step 2: Login
```
URL: http://localhost:3000/login

Data:
- Email/Phone/Username: test@example.com
- Password: Test@123456

Expected:
✅ Login successful
✅ Console log: "NIK loaded from AuthContext: 3201234567890123"
✅ Redirect to /dashboard or /bpjs_card
```

### Step 3: Lengkapi Data
```
URL: http://localhost:3000/completely_data

Check:
✅ NIK field auto-filled: 3201234567890123
✅ NIK field is disabled
✅ No warning message

Fill Data:
KTP/KK:
- Nomor KK: 3201234567890123
- Nama Lengkap: John Doe
- Tempat Lahir: Jakarta
- Tanggal Lahir: 1990-01-15
- Jenis Kelamin: Laki-laki
- Alamat: Jl. Merdeka No. 123, Jakarta Pusat
- Agama: Islam
- Status Perkawinan: Belum Kawin
- Pekerjaan: Karyawan Swasta
- Kewarganegaraan: WNI

BPJS:
- Faskes Utama: RSUD Jakarta
- Kelas Perawatan: KELAS I

Expected:
✅ Console log: "KTP data created: {...}"
✅ Console log: "BPJS data created: {...}"
✅ Redirect to /dashboard
```

### Step 4: View BPJS Card
```
URL: http://localhost:3000/bpjs_card

Expected:
✅ BPJS card displayed
✅ No. Kartu: (auto-generated)
✅ Nama: John Doe
✅ NIK: 3201234567890123
✅ Faskes: RSUD Jakarta
✅ Kelas: KELAS I
✅ Status: PENDING
```

---

## 🔍 Console Logs to Check

### Browser Console (F12):

#### After Login:
```
NIK loaded from AuthContext: 3201234567890123
```

#### During Submit:
```
Submitting BPJS data: {
  nik: "3201234567890123",
  faskesUtama: "RSUD Jakarta",
  kelasPerawatan: "KELAS I",
  tanggalDaftar: "2025-11-11T07:30:00.000Z"
}
BPJS Response status: 201
KTP data created: { success: true, data: {...} }
BPJS data created: { success: true, data: {...} }
```

### Backend Logs:

```
[14:36:20 INF] SIMA BPJS API started successfully
[14:36:25 INF] User registered successfully: test_user
[14:36:30 INF] User logged in successfully: test_user from IP: ::1
[14:36:35 INF] HTTP POST /api/KtpKk responded 201 in 123.45 ms
[14:36:36 INF] HTTP POST /api/Bpjs responded 201 in 234.56 ms
```

---

## ❌ Test Error Scenarios

### Error 1: NIK Tidak Terdeteksi
```
Scenario: Login dengan user lama (tanpa NIK)

Expected:
⚠️ Warning: "NIK tidak terdeteksi. Pastikan Anda sudah login dengan benar."
Console warning: "NIK not found in stored user data"
```

### Error 2: Duplicate BPJS
```
Scenario: Submit data 2x dengan NIK yang sama

Expected:
❌ Error: "NIK already has BPJS record"
Console log: "BPJS Error Response: {...}"
```

### Error 3: Invalid Kelas Perawatan
```
Scenario: Submit dengan kelas perawatan tidak valid

Expected:
❌ Error: "Validation error: Kelas Perawatan must be KELAS I, KELAS II, or KELAS III"
```

### Error 4: Token Expired
```
Scenario: Wait 60+ minutes after login, then submit

Expected:
❌ Error: 401 Unauthorized
Redirect to /login
```

---

## 🐛 Debugging Checklist

### If NIK Not Showing:
- [ ] Check localStorage: `localStorage.getItem('user')`
- [ ] Check if NIK in response: Open Network tab → Login request → Response
- [ ] Check console for errors
- [ ] Try logout and login again

### If Submit Fails:
- [ ] Check Network tab → Request payload
- [ ] Check Response → Error message
- [ ] Check backend logs
- [ ] Check if token valid: `localStorage.getItem('token')`

### If JSON Parse Error:
- [ ] Check Response → Preview (should be valid JSON)
- [ ] Check if response is empty
- [ ] Check backend logs for errors

---

## 📊 Database Check

### After Successful Submit:

#### Check Users Table:
```sql
SELECT * FROM Users WHERE Username = 'test_user';
```
Expected: 1 row with NIK = '3201234567890123'

#### Check KtpKk Table:
```sql
SELECT * FROM KtpKk WHERE Nik = '3201234567890123';
```
Expected: 1 row with all data filled

#### Check Bpjs Table:
```sql
SELECT * FROM Bpjs WHERE Nik = '3201234567890123';
```
Expected: 1 row with:
- NoBpjs: (auto-generated, 13 digits)
- StatusPeserta: 'PENDING'
- FaskesUtama: 'RSUD Jakarta'
- KelasPerawatan: 'KELAS I'

---

## 🔧 Quick Fixes

### Problem: Port Already in Use
```bash
# Windows
netstat -ano | findstr :5189
taskkill /F /PID [PID_NUMBER]

# Then restart
dotnet run
```

### Problem: Build Failed
```bash
# Clean and rebuild
dotnet clean
dotnet build
dotnet run
```

### Problem: Frontend Not Updating
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

---

## ✨ Success Indicators

### ✅ Everything Working:
1. No errors in browser console
2. No errors in backend logs
3. NIK auto-filled in form
4. Submit successful (both KTP and BPJS)
5. Redirect to dashboard
6. Data visible in database
7. BPJS card can be viewed

### ❌ Something Wrong:
1. Errors in console
2. Warning messages
3. NIK not filled
4. Submit fails
5. No redirect
6. Data not in database

---

## 📞 Need Help?

### Check Documentation:
- `FIX_JSON_PARSING_ERROR.md` - JSON parsing issues
- `FIX_NIK_DETECTION.md` - NIK not showing
- `FIX_BPJS_SUBMISSION_ERROR.md` - Submit fails
- `SUMMARY_ALL_FIXES.md` - Complete overview

### Common Issues:
1. **NIK not showing** → Check login response, check localStorage
2. **Submit fails** → Check validation, check token
3. **JSON error** → Check response format, check backend logs
4. **401 Error** → Token expired or invalid, login again

---

## 🎯 Quick Test Commands

### Test API Directly (using curl):

#### Register:
```bash
curl -X POST http://localhost:5189/api/Auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "test_user",
    "password": "Test@123456",
    "nik": "3201234567890123",
    "email": "test@example.com",
    "phoneNumber": "081234567890",
    "dateOfBirth": "1990-01-15"
  }'
```

#### Login:
```bash
curl -X POST http://localhost:5189/api/Auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "emailOrPhone": "test@example.com",
    "password": "Test@123456"
  }'
```

#### Create KTP (replace TOKEN):
```bash
curl -X POST http://localhost:5189/api/KtpKk \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "nik": "3201234567890123",
    "noKk": "3201234567890123",
    "namaLengkap": "John Doe",
    "tempatLahir": "Jakarta",
    "tanggalLahir": "1990-01-15",
    "jenisKelamin": "L",
    "alamat": "Jl. Merdeka No. 123",
    "agama": "Islam",
    "statusPerkawinan": "Belum Kawin",
    "pekerjaan": "Karyawan Swasta",
    "kewarganegaraan": "WNI"
  }'
```

---

**Happy Testing! 🚀**

_Last Updated: November 11, 2025_
