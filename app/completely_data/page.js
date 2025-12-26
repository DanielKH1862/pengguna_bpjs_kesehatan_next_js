'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '../contexts/AuthContext';
import styles from './completely_data.module.css';

export default function CompletelyData() {
  const router = useRouter();
  const { user } = useAuthContext();
  const [formData, setFormData] = useState({
    // KtpKk fields
    nik: '',
    noKk: '',
    namaLengkap: '',
    tempatLahir: '',
    tanggalLahir: '',
    jenisKelamin: 'L',
    alamat: '',
    agama: '',
    statusPerkawinan: '',
    pekerjaan: '',
    kewarganegaraan: 'WNI',

    // Bpjs fields
    faskesUtama: '',
    kelasPerawatan: 'KELAS I',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Function to fetch KTP data from external API
  const fetchKtpData = async (nik) => {
    try {
      const response = await fetch('https://ktp.chasouluix.biz.id/api/ktp/all');
      if (!response.ok) {
        throw new Error('Failed to fetch KTP data');
      }
      const result = await response.json();

      if (result.success && result.data) {
        // Find KTP data matching the user's NIK
        const ktpData = result.data.find(item => item.nik === nik);

        if (ktpData) {
          console.log('KTP data found:', ktpData);
          // Auto-fill form with KTP data
          setFormData((prev) => ({
            ...prev,
            nik: ktpData.nik || prev.nik,
            namaLengkap: ktpData.nama_lengkap || '',
            tempatLahir: ktpData.tempat_lahir || '',
            tanggalLahir: ktpData.tanggal_lahir || '',
            jenisKelamin: ktpData.jenis_kelamin || 'L',
            alamat: ktpData.alamat || '',
            agama: ktpData.agama || '',
            statusPerkawinan: ktpData.status_perkawinan || '',
            pekerjaan: ktpData.pekerjaan || '',
            kewarganegaraan: ktpData.kewarganegaraan || 'WNI',
          }));
          console.log('Form auto-filled with KTP data');
        } else {
          console.log('No KTP data found for NIK:', nik);
        }
      }
    } catch (error) {
      console.error('Error fetching KTP data:', error);
    }
  };

  useEffect(() => {
    // Try to get NIK from AuthContext first, then from localStorage
    let userNik = null;

    if (user && user.nik) {
      userNik = user.nik;
      console.log('NIK loaded from AuthContext:', user.nik);
    } else {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser);
          if (parsedUser.nik) {
            userNik = parsedUser.nik;
            console.log('NIK loaded from localStorage:', parsedUser.nik);
          } else {
            console.warn('NIK not found in stored user data');
          }
        } catch (error) {
          console.error('Error parsing stored user:', error);
        }
      } else {
        console.warn('No user data found in localStorage');
      }
    }

    if (userNik) {
      setFormData((prev) => ({ ...prev, nik: userNik }));
      // Automatically fetch KTP data when NIK is available
      fetchKtpData(userNik);
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Step 1: POST to KtpKk
      const ktpResponse = await fetch('/api/KtpKk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Assuming token is stored in localStorage after login
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          nik: formData.nik,
          noKk: formData.noKk,
          namaLengkap: formData.namaLengkap,
          tempatLahir: formData.tempatLahir,
          tanggalLahir: formData.tanggalLahir,
          jenisKelamin: formData.jenisKelamin,
          alamat: formData.alamat,
          agama: formData.agama,
          statusPerkawinan: formData.statusPerkawinan,
          pekerjaan: formData.pekerjaan,
          kewarganegaraan: formData.kewarganegaraan,
        }),
      });

      if (!ktpResponse.ok) {
        let errorMessage = 'Failed to submit KTP data.';
        try {
          const text = await ktpResponse.text();
          if (text) {
            const errorData = JSON.parse(text);
            errorMessage = errorData.message || errorMessage;
          }
        } catch (parseError) {
          console.error('Error parsing KTP response:', parseError);
        }
        throw new Error(errorMessage);
      }

      // Parse successful KTP response
      const ktpData = await ktpResponse.json();
      console.log('KTP data created:', ktpData);

      // Step 2: POST to Bpjs
      console.log('Submitting BPJS data:', {
        nik: formData.nik,
        faskesUtama: formData.faskesUtama,
        kelasPerawatan: formData.kelasPerawatan,
        tanggalDaftar: new Date().toISOString(),
      });

      const bpjsResponse = await fetch('/api/Bpjs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          nik: formData.nik,
          faskesUtama: formData.faskesUtama,
          kelasPerawatan: formData.kelasPerawatan,
          tanggalDaftar: new Date().toISOString(),
        }),
      });

      console.log('BPJS Response status:', bpjsResponse.status);

      if (!bpjsResponse.ok) {
        let errorMessage = 'Failed to submit BPJS data.';
        try {
          const text = await bpjsResponse.text();
          console.log('BPJS Error Response:', text);
          if (text) {
            const errorData = JSON.parse(text);
            console.log('BPJS Error Data:', errorData);
            // Check for validation errors
            if (errorData.errors) {
              const validationErrors = Object.values(errorData.errors).flat().join(', ');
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

      // Parse successful BPJS response
      const bpjsData = await bpjsResponse.json();
      console.log('BPJS data created:', bpjsData);

      // Redirect to a success page or dashboard
      router.push('/dashboard');

    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2>Lengkapi Data Anda</h2>

        {!formData.nik && (
          <div className={styles.warning} style={{ backgroundColor: '#fff3cd', padding: '10px', marginBottom: '15px', borderRadius: '5px', color: '#856404' }}>
            ⚠️ NIK tidak terdeteksi. Pastikan Anda sudah login dengan benar.
          </div>
        )}

        <fieldset className={styles.fieldset}>
          <legend>Data KTP & KK</legend>
          <input name="nik" value={formData.nik} onChange={handleChange} placeholder="NIK (akan terisi otomatis setelah login)" required className={styles.input} disabled />
          <input name="noKk" value={formData.noKk} onChange={handleChange} placeholder="Nomor KK" required className={styles.input} />
          <input name="namaLengkap" value={formData.namaLengkap} onChange={handleChange} placeholder="Nama Lengkap" required className={styles.input} />
          <input name="tempatLahir" value={formData.tempatLahir} onChange={handleChange} placeholder="Tempat Lahir" required className={styles.input} />
          <input type="date" name="tanggalLahir" value={formData.tanggalLahir} onChange={handleChange} placeholder="Tanggal Lahir" required className={styles.input} />
          <select name="jenisKelamin" value={formData.jenisKelamin} onChange={handleChange} required className={styles.input}>
            <option value="L">Laki-laki</option>
            <option value="P">Perempuan</option>
          </select>
          <textarea name="alamat" value={formData.alamat} onChange={handleChange} placeholder="Alamat" required className={styles.input}></textarea>
          <input name="agama" value={formData.agama} onChange={handleChange} placeholder="Agama" required className={styles.input} />
          <input name="statusPerkawinan" value={formData.statusPerkawinan} onChange={handleChange} placeholder="Status Perkawinan" required className={styles.input} />
          <input name="pekerjaan" value={formData.pekerjaan} onChange={handleChange} placeholder="Pekerjaan" required className={styles.input} />
          <select name="kewarganegaraan" value={formData.kewarganegaraan} onChange={handleChange} required className={styles.input}>
            <option value="WNI">WNI</option>
            <option value="WNA">WNA</option>
          </select>
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend>Data BPJS</legend>
          <input name="faskesUtama" value={formData.faskesUtama} onChange={handleChange} placeholder="Faskes Utama" required className={styles.input} />
          <select name="kelasPerawatan" value={formData.kelasPerawatan} onChange={handleChange} required className={styles.input}>
            <option value="KELAS I">Kelas I</option>
            <option value="KELAS II">Kelas II</option>
            <option value="KELAS III">Kelas III</option>
          </select>
        </fieldset>

        {error && <p className={styles.error}>{error}</p>}

        <button type="submit" disabled={isLoading} className={styles.button}>
          {isLoading ? 'Menyimpan...' : 'Simpan Data'}
        </button>
      </form>
    </div>
  );
}
