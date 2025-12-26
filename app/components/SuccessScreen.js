'use client';
import React from 'react';
import Link from 'next/link';
import styles from './SuccessScreen.module.css';

const SuccessScreen = ({ formData }) => {
  // Generate a random mock Virtual Account number
  const virtualAccountNumber = Math.floor(1000000000000 + Math.random() * 9000000000000);

  return (
    <div className={styles.container}>
      <div className={styles.iconWrapper}>
        <svg className={styles.checkmark} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
          <circle className={styles.checkmarkCircle} cx="26" cy="26" r="25" fill="none" />
          <path className={styles.checkmarkCheck} fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
        </svg>
      </div>
      <h2 className={styles.title}>Pendaftaran Berhasil!</h2>
      <p className={styles.message}>
        Selamat, <strong>{formData.fullName}</strong> telah berhasil terdaftar sebagai peserta BPJS Kesehatan.
      </p>
      <div className={styles.vaContainer}>
        <p className={styles.vaLabel}>Nomor Virtual Account Anda</p>
        <p className={styles.vaNumber}>{virtualAccountNumber}</p>
      </div>
      <p className={styles.instruction}>
        Silakan lakukan pembayaran iuran pertama sebelum tanggal 10 bulan berikutnya untuk mengaktifkan kepesertaan Anda.
      </p>
      <div className={styles.buttonGroup}>
        <Link href="/dashboard" className={`${styles.button} ${styles.primaryButton}`}>
            Lihat Detail Anggota
        </Link>
        <Link href="/" className={`${styles.button} ${styles.secondaryButton}`}>
            Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
};

export default SuccessScreen;
