'use client';

import { useState } from 'react';
import styles from './aduan_komplain.module.css';

export default function AduanKomplainPage() {
  const [formData, setFormData] = useState({
    nama: '',
    kategori: '',
    prioritas: '',
    deskripsi: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.nama.trim()) {
      setError('Nama harus diisi');
      return false;
    }
    if (!formData.kategori) {
      setError('Kategori harus dipilih');
      return false;
    }
    if (!formData.deskripsi.trim()) {
      setError('Deskripsi masalah harus diisi');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Reset previous errors
    setError('');
    
    // Validate form
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Prepare data for submission
      const submissionData = {
        NamaPengadu: formData.nama,
        Kategori: formData.kategori,
        Prioritas: formData.prioritas,
        Deskripsi: formData.deskripsi,
        // Note: In a real implementation, we would include IdBpjs and NoKartu if available
      };
      
      // Submit to API
      const response = await fetch('/api/aduan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
      });
      
      const result = await response.json();
      
      if (response.ok && result.success) {
        setIsSubmitted(true);
        // Reset form
        setFormData({
          nama: '',
          kategori: '',
          prioritas: '',
          deskripsi: '',
        });
        setTimeout(() => {
          setIsSubmitted(false);
        }, 5000);
      } else {
        // Handle validation errors from the backend
        if (result.errors) {
          const errorMessages = Object.values(result.errors)
            .flat()
            .join(', ');
          setError(`Error validasi: ${errorMessages}`);
        } else {
          setError(result.message || 'Gagal mengirim pengaduan. Silakan coba lagi.');
        }
      }
    } catch (err) {
      console.error('Error submitting complaint:', err);
      setError(`Terjadi kesalahan saat mengirim pengaduan: ${err.message}. Silakan coba lagi.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.contentWrapper}>
        <h1 className={styles.title}>Pengaduan & Keluhan</h1>
        <p className={styles.subtitle}>
          Kami mendengarkan dan siap membantu. Sampaikan keluhan atau masukan Anda di sini.
        </p>

        {error && (
          <div className={styles.errorMessage}>
            {error}
          </div>
        )}

        {isSubmitted && (
          <div className={styles.successMessage}>
            ✓ Pengaduan Anda telah berhasil diterima. Terima kasih!
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          {/* Nama */}
          <div className={styles.formGroup}>
            <label htmlFor="nama" className={styles.label}>
              Nama Lengkap <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              id="nama"
              name="nama"
              value={formData.nama}
              onChange={handleInputChange}
              placeholder="Masukkan nama lengkap Anda"
              required
              className={styles.input}
              disabled={isSubmitting}
            />
          </div>

          {/* Kategori Pengaduan */}
          <div className={styles.formGroup}>
            <label htmlFor="kategori" className={styles.label}>
              Kategori Pengaduan <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              id="kategori"
              name="kategori"
              value={formData.kategori}
              onChange={handleInputChange}
              placeholder="Masukkan kategori pengaduan"
              required
              className={styles.input}
              disabled={isSubmitting}
            />
          </div>

          {/* Prioritas */}
          <div className={styles.formGroup}>
            <label htmlFor="prioritas" className={styles.label}>
              Prioritas
            </label>
            <input
              type="text"
              id="prioritas"
              name="prioritas"
              value={formData.prioritas}
              onChange={handleInputChange}
              placeholder="Masukkan prioritas pengaduan"
              required
              className={styles.input}
              disabled={isSubmitting}
            />
          </div>

          {/* Deskripsi */}
          <div className={styles.formGroup}>
            <label htmlFor="deskripsi" className={styles.label}>
              Deskripsi Masalah <span className={styles.required}>*</span>
            </label>
            <textarea
              id="deskripsi"
              name="deskripsi"
              value={formData.deskripsi}
              onChange={handleInputChange}
              placeholder="Jelaskan masalah atau keluhan Anda secara detail"
              required
              rows={6}
              className={styles.textarea}
              disabled={isSubmitting}
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className={styles.submitButton}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Mengirim...' : 'Kirim Pengaduan'}
          </button>
        </form>
      </div>
    </div>
  );
}