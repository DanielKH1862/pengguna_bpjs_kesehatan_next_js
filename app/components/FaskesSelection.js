'use client';
import React, { useState, useEffect } from 'react';
import styles from './FaskesSelection.module.css';
import { faskesService } from '../services/api';

// Fallback mock data for when API is unavailable
const mockFaskes = [
  { id: 1, namaFaskes: 'Puskesmas Kecamatan Setiabudi', alamat: 'Jl. Halimun Raya No.2, Jakarta Selatan' },
  { id: 2, namaFaskes: 'Klinik Pratama Medika', alamat: 'Jl. Prof. Dr. Satrio No. 15, Jakarta Selatan' },
  { id: 3, namaFaskes: 'RSUD Mampang Prapatan', alamat: 'Jl. Kapten Tendean No. 9, Jakarta Selatan' },
  { id: 4, namaFaskes: 'Puskesmas Kelurahan Menteng Atas', alamat: 'Jl. Minangkabau Dalam No. 3, Jakarta Selatan' },
];

const FaskesSelection = ({ formData, setFormData, nextStep, prevStep }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFaskes, setSelectedFaskes] = useState(formData.faskes || null);
  const [faskesList, setFaskesList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFaskes = async () => {
      try {
        const data = await faskesService.getAll();
        if (Array.isArray(data) && data.length > 0) {
          // Map API response to consistent structure
          const mappedData = data.map(f => ({
            id: f.idFaskes || f.id,
            name: f.namaFaskes || f.name,
            address: f.alamat || f.address
          }));
          setFaskesList(mappedData);
        } else {
          // Use mock data as fallback
          setFaskesList(mockFaskes.map(f => ({
            id: f.id,
            name: f.namaFaskes,
            address: f.alamat
          })));
        }
      } catch (error) {
        console.error('Error fetching faskes:', error);
        // Use mock data as fallback
        setFaskesList(mockFaskes.map(f => ({
          id: f.id,
          name: f.namaFaskes,
          address: f.alamat
        })));
      } finally {
        setIsLoading(false);
      }
    };
    fetchFaskes();
  }, []);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSelect = (faskes) => {
    setSelectedFaskes(faskes);
  };

  const handleUseCurrentLocation = () => {
    // geolocation logic would go here
    alert("Menggunakan lokasi saat ini (fitur dalam pengembangan).");
    // For now, let's just select the first one as an example
    if (faskesList.length > 0) {
      setSelectedFaskes(faskesList[0]);
    }
  };

  const handleSubmit = () => {
    if (selectedFaskes) {
      setFormData({ ...formData, faskes: selectedFaskes });
      nextStep();
    } else {
      alert("Silakan pilih Faskes terlebih dahulu.");
    }
  };

  const filteredFaskes = faskesList.filter(faskes =>
    faskes.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faskes.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <h2 className={styles.subTitle}>Pilih Faskes Tingkat 1</h2>
      <div className={styles.searchContainer}>
        <input
          type="text"
          placeholder="Cari berdasarkan nama atau alamat..."
          value={searchTerm}
          onChange={handleSearch}
          className={styles.searchInput}
        />
        <button onClick={handleUseCurrentLocation} className={styles.locationButton}>
          Gunakan Lokasi Saat Ini
        </button>
      </div>

      <div className={styles.faskesList}>
        {filteredFaskes.map(faskes => (
          <div
            key={faskes.id}
            className={`${styles.faskesItem} ${selectedFaskes?.id === faskes.id ? styles.selected : ''}`}
            onClick={() => handleSelect(faskes)}
          >
            <h3 className={styles.faskesName}>{faskes.name}</h3>
            <p className={styles.faskesAddress}>{faskes.address}</p>
          </div>
        ))}
      </div>

      <div className={styles.buttonGroup}>
        <button type="button" onClick={prevStep} className={`${styles.button} ${styles.prevButton}`}>
          Kembali
        </button>
        <button type="button" onClick={handleSubmit} className={`${styles.button} ${styles.nextButton}`} disabled={!selectedFaskes}>
          Lanjut
        </button>
      </div>
    </div>
  );
};

export default FaskesSelection;
