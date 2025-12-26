# Fix: NIK Tidak Terdeteksi Setelah Login di "Lengkapi Data Anda"

## Masalah yang Ditemukan

### 1. **API Response Tidak Konsisten**
- Backend mengembalikan `accessToken` tetapi frontend mencari `token`
- Backend tidak mengembalikan field `nik` dalam response login
- Menyebabkan JWT error: "JWT is not well formed, there are no dots (.)"

### 2. **NIK Tidak Tersimpan**
- Setelah login, NIK tidak tersimpan di localStorage
- Halaman "Lengkapi Data Anda" tidak bisa mengambil NIK
- Field NIK tetap kosong

## Solusi yang Diterapkan

### 1. **Perbaikan Backend (AuthController.cs)**

#### Sebelum:
```csharp
return Ok(new
{
    accessToken,
    refreshToken,
    username = user.Username,
    role = user.Role,
    email = user.Email,
    phoneNumber = user.PhoneNumber,
    expiresIn = 3600
});
```

#### Sesudah:
```csharp
return Ok(new
{
    token = accessToken,      // ✅ Frontend expects 'token'
    accessToken,              // ✅ Keep for backward compatibility
    refreshToken,
    username = user.Username,
    role = user.Role,
    nik = user.Nik,          // ✅ Add NIK to response
    email = user.Email,
    phoneNumber = user.PhoneNumber,
    expiresIn = 3600
});
```

### 2. **Perbaikan Frontend (completely_data/page.js)**

#### Perubahan:
1. **Import AuthContext**
   ```javascript
   import { useAuthContext } from '../contexts/AuthContext';
   const { user } = useAuthContext();
   ```

2. **Improved NIK Loading dengan Fallback**
   ```javascript
   useEffect(() => {
     // Try AuthContext first
     if (user && user.nik) {
       setFormData((prev) => ({ ...prev, nik: user.nik }));
       console.log('NIK loaded from AuthContext:', user.nik);
     } else {
       // Fallback to localStorage
       const storedUser = localStorage.getItem('user');
       if (storedUser) {
         try {
           const parsedUser = JSON.parse(storedUser);
           if (parsedUser.nik) {
             setFormData((prev) => ({ ...prev, nik: parsedUser.nik }));
             console.log('NIK loaded from localStorage:', parsedUser.nik);
           } else {
             console.warn('NIK not found in stored user data');
           }
         } catch (error) {
           console.error('Error parsing stored user:', error);
         }
       }
     }
   }, [user]);
   ```

3. **Warning Message untuk User**
   ```javascript
   {!formData.nik && (
     <div className={styles.warning}>
       ⚠️ NIK tidak terdeteksi. Pastikan Anda sudah login dengan benar.
     </div>
   )}
   ```

## Flow Lengkap Setelah Fix

### 1. **Register** (`/register`)
```
User mengisi form → POST /api/Auth/register
Response: { id, username, role, nik, email, phoneNumber, dateOfBirth }
```

### 2. **Login** (`/login`)
```
User login → POST /api/Auth/login
Response: {
  token: "eyJhbGc...",           ✅ Token untuk Authorization
  accessToken: "eyJhbGc...",     ✅ Backward compatibility
  refreshToken: "abc123...",
  username: "mahasiswa",
  role: "USER",
  nik: "3201234567890123",       ✅ NIK tersimpan
  email: "user@example.com",
  phoneNumber: "081234567890",
  expiresIn: 3600
}

Disimpan ke:
- localStorage.setItem('token', data.token)
- localStorage.setItem('user', JSON.stringify(data))
- AuthContext.user = data
```

### 3. **Lengkapi Data** (`/completely_data`)
```
1. useEffect mengambil NIK dari:
   - AuthContext.user.nik (prioritas pertama)
   - localStorage.getItem('user').nik (fallback)

2. NIK otomatis terisi di form (disabled field)

3. User mengisi data lainnya

4. Submit → POST /api/KtpKk dengan Authorization header
   Authorization: Bearer {token}

5. Submit → POST /api/Bpjs dengan Authorization header
   Authorization: Bearer {token}
```

## Testing

### Test Case 1: Login Baru
```bash
1. Register user baru dengan NIK
2. Login dengan kredensial
3. Buka halaman "Lengkapi Data Anda"
4. ✅ NIK harus terisi otomatis
5. ✅ Console log: "NIK loaded from AuthContext: 3201234567890123"
```

### Test Case 2: Refresh Page
```bash
1. Login
2. Buka "Lengkapi Data Anda"
3. Refresh page (F5)
4. ✅ NIK tetap terisi (dari localStorage)
5. ✅ Console log: "NIK loaded from localStorage: 3201234567890123"
```

### Test Case 3: NIK Tidak Ada
```bash
1. Login dengan user lama (tanpa NIK)
2. Buka "Lengkapi Data Anda"
3. ✅ Warning muncul: "⚠️ NIK tidak terdeteksi..."
4. ✅ Console warning: "NIK not found in stored user data"
```

## Debugging

### Cek di Browser Console:
```javascript
// Cek localStorage
console.log(localStorage.getItem('user'));
console.log(localStorage.getItem('token'));

// Cek AuthContext
// Lihat console logs dari useEffect
```

### Cek di Backend Logs:
```
[12:07:34 INF] User logged in successfully: mahasiswa from IP: ::1
```

### Cek JWT Token:
```bash
# Token harus punya format: xxx.yyy.zzz (3 parts separated by dots)
# Jika error "JWT is not well formed, there are no dots (.)"
# Berarti token tidak terkirim dengan benar
```

## Files Modified

### Backend:
- ✅ `sima_Bpjs_api/controllers/AuthController.cs`
  - Line 247: Added `token = accessToken`
  - Line 252: Added `nik = user.Nik`

### Frontend:
- ✅ `app/completely_data/page.js`
  - Import AuthContext
  - Improved NIK loading logic
  - Added warning message
  - Added console logs for debugging

## Status: FIXED ✅

NIK sekarang terdeteksi dengan benar setelah login dan otomatis terisi di form "Lengkapi Data Anda".

## Catatan Tambahan

- Pastikan user register dengan NIK yang valid
- NIK akan tersimpan di database saat register
- NIK akan dikembalikan saat login
- NIK akan otomatis terisi di form lengkapi data
- Jika NIK kosong, warning akan muncul
