'use client';
import React, { useState } from 'react';
import styles from './PersonalInformation.module.css';

const PersonalInformation = ({ formData, setFormData, nextStep, prevStep }) => {
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    let formattedValue = value;
    if (name === 'nik') {
      // Allow only numbers and limit to 16 digits
      formattedValue = value.replace(/[^0-9]/g, '').slice(0, 16);
    }

    setFormData({ ...formData, [name]: formattedValue });
    
    // Basic real-time validation
    if (formattedValue.trim() === '') {
      setErrors({ ...errors, [name]: `${name} is required`});
    } else {
      let newErrors = { ...errors };
      delete newErrors[name];
      setErrors(newErrors);
    }
  };

  const validate = () => {
    let tempErrors = {};
    if (!formData.nik || formData.nik.length !== 16) {
      tempErrors.nik = 'NIK must be 16 digits.';
    }
    if (!formData.fullName || formData.fullName.trim() === '') {
      tempErrors.fullName = 'Full Name is required.';
    }
    if (!formData.dob) {
      tempErrors.dob = 'Date of Birth is required.';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      nextStep();
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h2 className={styles.subTitle}>Informasi Personal</h2>
      <div className={styles.inputGroup}>
        <label htmlFor="nik" className={styles.label}>Nomor Induk Kependudukan (NIK)</label>
        <input
          type="text"
          name="nik"
          id="nik"
          className={styles.input}
          value={formData.nik}
          onChange={handleChange}
          placeholder="Masukkan 16 digit NIK Anda"
        />
        {errors.nik && <p className={styles.error}>{errors.nik}</p>}
      </div>
      <div className={styles.inputGroup}>
        <label htmlFor="fullName" className={styles.label}>Nama Lengkap (Sesuai KTP)</label>
        <input
          type="text"
          name="fullName"
          id="fullName"
          className={styles.input}
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Masukkan Nama Lengkap Anda"
        />
        {errors.fullName && <p className={styles.error}>{errors.fullName}</p>}
      </div>
      <div className={styles.inputGroup}>
        <label htmlFor="dob" className={styles.label}>Tanggal Lahir</label>
        <input
          type="date"
          name="dob"
          id="dob"
          className={styles.input}
          value={formData.dob}
          onChange={handleChange}
        />
        {errors.dob && <p className={styles.error}>{errors.dob}</p>}
      </div>
      <div className={styles.buttonGroup}>
        <button type="button" onClick={prevStep} className={`${styles.button} ${styles.prevButton}`}>
          Kembali
        </button>
        <button type="submit" className={`${styles.button} ${styles.nextButton}`}>
          Lanjut
        </button>
      </div>
    </form>
  );
};

export default PersonalInformation;
