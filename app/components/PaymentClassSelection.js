'use client';
import React, { useState } from 'react';
import styles from './PaymentClassSelection.module.css';

const paymentClasses = [
  {
    id: 'kelas1',
    name: 'Kelas I',
    fee: 'Rp 150.000',
    benefits: [
      'Ruang perawatan kelas 1.',
      'Akomodasi 1-2 orang per kamar.',
      'Fasilitas kamar mandi dalam.',
    ],
  },
  {
    id: 'kelas2',
    name: 'Kelas II',
    fee: 'Rp 100.000',
    benefits: [
      'Ruang perawatan kelas 2.',
      'Akomodasi 3-5 orang per kamar.',
      'Fasilitas kamar mandi di luar.',
    ],
  },
  {
    id: 'kelas3',
    name: 'Kelas III',
    fee: 'Rp 35.000',
    benefits: [
      'Ruang perawatan kelas 3.',
      'Akomodasi lebih dari 5 orang per kamar.',
      'Fasilitas kamar mandi bersama.',
    ],
  },
];

const PaymentClassSelection = ({ formData, setFormData, nextStep, prevStep }) => {
  const [selectedClass, setSelectedClass] = useState(formData.paymentClass || '');

  const handleSelect = (classId) => {
    setSelectedClass(classId);
  };
  
  const handleSubmit = () => {
    if (selectedClass) {
      setFormData({ ...formData, paymentClass: selectedClass });
      nextStep();
    } else {
      alert("Silakan pilih kelas iuran terlebih dahulu.");
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.subTitle}>Pilih Kelas Iuran</h2>
      <div className={styles.classContainer}>
        {paymentClasses.map((pc) => (
          <div
            key={pc.id}
            className={`${styles.classCard} ${selectedClass === pc.id ? styles.selected : ''}`}
            onClick={() => handleSelect(pc.id)}
          >
            <h3 className={styles.className}>{pc.name}</h3>
            <p className={styles.classFee}>{pc.fee} <span className={styles.perMonth}>/ bulan</span></p>
            <ul className={styles.benefitsList}>
              {pc.benefits.map((benefit, index) => (
                <li key={index}>{benefit}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={styles.buttonGroup}>
        <button type="button" onClick={prevStep} className={`${styles.button} ${styles.prevButton}`}>
          Kembali
        </button>
        <button type="button" onClick={handleSubmit} className={`${styles.button} ${styles.nextButton}`} disabled={!selectedClass}>
          Lanjut
        </button>
      </div>
    </div>
  );
};

export default PaymentClassSelection;
