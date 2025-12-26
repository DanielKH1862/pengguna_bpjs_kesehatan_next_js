'use client';
import React, { useState } from 'react';
import styles from './ReviewAndConfirmation.module.css';
import { bpjsService, ktpService } from '../services/api';

const ReviewAndConfirmation = ({ formData, setFormData, nextStep, prevStep }) => {
  const [agreed, setAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const { participantType, nik, fullName, dob, faskes, paymentClass } = formData;

  const paymentClassDetails = {
    kelas1: { name: 'Kelas I', fee: 'Rp 150.000', kelasPerawatan: 'I' },
    kelas2: { name: 'Kelas II', fee: 'Rp 100.000', kelasPerawatan: 'II' },
    kelas3: { name: 'Kelas III', fee: 'Rp 35.000', kelasPerawatan: 'III' },
  };

  const handleSubmit = async () => {
    if (!agreed) {
      alert('Anda harus menyetujui Syarat dan Ketentuan untuk melanjutkan.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      // Prepare BPJS data for submission
      const bpjsData = {
        nik: nik,
        faskesUtama: faskes.name,
        kelasPerawatan: paymentClassDetails[paymentClass]?.kelasPerawatan || 'III',
        jenisPeserta: participantType === 'family' ? 'ANGGOTA_KELUARGA' : 'MANDIRI',
        statusPeserta: 'PENDING'
      };

      console.log('Submitting BPJS data:', bpjsData);

      // Submit to API
      const result = await bpjsService.create(bpjsData);
      console.log('BPJS registration successful:', result);

      nextStep();
    } catch (err) {
      console.error('Error submitting BPJS registration:', err);
      setError(err.message || 'Gagal mendaftar BPJS. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.subTitle}>Konfirmasi Pendaftaran</h2>
      <div className={styles.summaryGrid}>
        <div className={styles.summaryItem}>
          <span className={styles.itemLabel}>Jenis Peserta</span>
          <span className={styles.itemValue}>{participantType === 'family' ? 'Anggota Keluarga' : 'Peserta Mandiri'}</span>
        </div>
        <div className={styles.summaryItem}>
          <span className={styles.itemLabel}>NIK</span>
          <span className={styles.itemValue}>{nik}</span>
        </div>
        <div className={styles.summaryItem}>
          <span className={styles.itemLabel}>Nama Lengkap</span>
          <span className={styles.itemValue}>{fullName}</span>
        </div>
        <div className={styles.summaryItem}>
          <span className={styles.itemLabel}>Tanggal Lahir</span>
          <span className={styles.itemValue}>{dob}</span>
        </div>
        <div className={styles.summaryItem}>
          <span className={styles.itemLabel}>Faskes Tingkat 1</span>
          <span className={styles.itemValue}>{faskes.name}</span>
        </div>
        <div className={styles.summaryItem}>
          <span className={styles.itemLabel}>Kelas Iuran</span>
          <span className={styles.itemValue}>{paymentClassDetails[paymentClass]?.name}</span>
        </div>
        <div className={styles.summaryItem}>
          <span className={styles.itemLabel}>Total Iuran Bulanan</span>
          <span className={`${styles.itemValue} ${styles.totalFee}`}>{paymentClassDetails[paymentClass]?.fee}</span>
        </div>
      </div>

      <div className={styles.termsContainer}>
        <input
          type="checkbox"
          id="terms"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className={styles.checkbox}
        />
        <label htmlFor="terms" className={styles.termsLabel}>
          Saya menyatakan bahwa data yang saya isikan adalah benar dan saya menyetujui <a href="/terms" target="_blank" className={styles.termsLink}>Syarat dan Ketentuan</a> yang berlaku.
        </label>
      </div>

      {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: '1rem' }}>{error}</p>}

      <div className={styles.buttonGroup}>
        <button type="button" onClick={prevStep} className={`${styles.button} ${styles.prevButton}`} disabled={isSubmitting}>
          Kembali
        </button>
        <button type="button" onClick={handleSubmit} className={`${styles.button} ${styles.nextButton}`} disabled={!agreed || isSubmitting}>
          {isSubmitting ? 'Mendaftar...' : 'Daftar & Bayar'}
        </button>
      </div>
    </div>
  );
};

export default ReviewAndConfirmation;
