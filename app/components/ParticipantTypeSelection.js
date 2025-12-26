import React from 'react';
import styles from './ParticipantTypeSelection.module.css';

const ParticipantTypeSelection = ({ formData, setFormData, nextStep }) => {
  const handleSelection = (type) => {
    setFormData({ ...formData, participantType: type });
    nextStep();
  };

  return (
    <div className={styles.selectionContainer}>
      <h2 className={styles.subTitle}>Pilih Jenis Pendaftaran</h2>
      <p className={styles.description}>
        Pilih apakah Anda mendaftarkan anggota keluarga baru yang iurannya akan digabung dengan Kepala Keluarga, atau mendaftarkan peserta mandiri baru.
      </p>
      <div className={styles.cardContainer}>
        <div
          className={styles.card}
          onClick={() => handleSelection('family')}
        >
          <div className={styles.cardIcon}>👨‍👩‍👧‍👦</div>
          <h3 className={styles.cardTitle}>Anggota Keluarga</h3>
          <p className={styles.cardDescription}>
            Tambahkan istri/suami/anak sebagai tanggungan Kepala Keluarga.
          </p>
        </div>
        <div
          className={styles.card}
          onClick={() => handleSelection('individual')}
        >
          <div className={styles.cardIcon}>👤</div>
          <h3 className={styles.cardTitle}>Peserta Mandiri</h3>
          <p className={styles.cardDescription}>
            Daftarkan diri Anda atau orang lain sebagai peserta perorangan baru.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ParticipantTypeSelection;
