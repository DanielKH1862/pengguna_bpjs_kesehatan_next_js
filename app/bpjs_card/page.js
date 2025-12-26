'use client';

import { useEffect, useState, useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { useAuthContext } from '../contexts/AuthContext';
import { bpjsService } from '../services/api';
import styles from './bpjs_card.module.css';

export default function BpjsCardPage() {
  const { user } = useAuthContext();
  const [bpjsData, setBpjsData] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const componentRef = useRef();

  useEffect(() => {
    if (user && user.nik) {
      const fetchBpjsData = async () => {
        setIsLoading(true);
        setError('');
        try {
          const data = await bpjsService.getByNik(user.nik);
          if (data) {
            setBpjsData(data);
            console.log('BPJS data loaded:', data);
          } else {
            setError('Data BPJS tidak ditemukan. Silakan lengkapi data Anda terlebih dahulu.');
          }
        } catch (err) {
          setError(err.message || 'Gagal mengambil data BPJS.');
        } finally {
          setIsLoading(false);
        }
      };
      fetchBpjsData();
    } else {
      setIsLoading(false);
      setError("Anda harus login untuk melihat kartu BPJS.");
    }
  }, [user]);

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  if (isLoading) {
    return <div className={styles.centerMessage}>Memuat data...</div>;
  }

  if (error) {
    return <div className={styles.centerMessage}>{error}</div>;
  }

  if (!bpjsData) {
    return <div className={styles.centerMessage}>Data BPJS tidak lengkap atau tidak ditemukan.</div>;
  }

  if (!bpjsData.ktpKk) {
    return <div className={styles.centerMessage}>Data KTP/KK tidak ditemukan untuk kartu BPJS ini.</div>;
  }

  return (
    <div className={styles.pageContainer}>
      <div ref={componentRef} className={styles.cardContainer}>
        <div className={styles.cardHeader}>
          <img src="/images/logo-bpjs.png" alt="Logo BPJS" className={styles.logo} />
          <h2>KARTU INDONESIA SEHAT</h2>
        </div>
        <div className={styles.cardBody}>
          <div className={styles.info}>
            <p><strong>No. Kartu:</strong> {bpjsData.noBpjs || 'N/A'}</p>
            <p><strong>Nama:</strong> {bpjsData.ktpKk?.namaLengkap || 'N/A'}</p>
            <p><strong>Tgl. Lahir:</strong> {bpjsData.ktpKk?.tanggalLahir ? new Date(bpjsData.ktpKk.tanggalLahir).toLocaleDateString('id-ID') : 'N/A'}</p>
            <p><strong>NIK:</strong> {bpjsData.nik || 'N/A'}</p>
            <p><strong>Faskes Tk. I:</strong> {bpjsData.faskesUtama || 'N/A'}</p>
            <p><strong>Kelas Rawat:</strong> {bpjsData.kelasPerawatan || 'N/A'}</p>
            <p><strong>Status:</strong> <span className={bpjsData.statusPeserta === 'AKTIF' ? styles.active : styles.inactive}>{bpjsData.statusPeserta || 'PENDING'}</span></p>
          </div>
        </div>
        <div className={styles.cardFooter}>
          <p>"Dengan Gotong Royong, Semua Tertolong"</p>
        </div>
      </div>
    </div>
  );
}
