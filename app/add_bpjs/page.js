'use client';

import React, { useState } from 'react';
import styles from './add_bpjs.module.css';

import ParticipantTypeSelection from '../components/ParticipantTypeSelection';
import PersonalInformation from '../components/PersonalInformation';
import FaskesSelection from '../components/FaskesSelection';
import PaymentClassSelection from '../components/PaymentClassSelection';
import ReviewAndConfirmation from '../components/ReviewAndConfirmation';
import SuccessScreen from '../components/SuccessScreen';
import ProgressBar from '../components/ProgressBar';

const AddBpjsMember = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    participantType: '',
    nik: '',
    fullName: '',
    dob: '',
    faskes: {},
    paymentClass: '',
  });

  const nextStep = () => setStep((prevStep) => prevStep + 1);
  const prevStep = () => setStep((prevStep) => prevStep - 1);

  const steps = [
    'Pilih Jenis Peserta',
    'Isi Data Diri',
    'Pilih Faskes',
    'Pilih Kelas',
    'Konfirmasi',
  ];

  const renderStep = () => {
    switch (step) {
      case 1:
        return <ParticipantTypeSelection formData={formData} setFormData={setFormData} nextStep={nextStep} />;
      case 2:
        return <PersonalInformation formData={formData} setFormData={setFormData} nextStep={nextStep} prevStep={prevStep} />;
      case 3:
        return <FaskesSelection formData={formData} setFormData={setFormData} nextStep={nextStep} prevStep={prevStep} />;
      case 4:
        return <PaymentClassSelection formData={formData} setFormData={setFormData} nextStep={nextStep} prevStep={prevStep} />;
      case 5:
        return <ReviewAndConfirmation formData={formData} setFormData={setFormData} nextStep={nextStep} prevStep={prevStep} />;
      case 6:
        return <SuccessScreen formData={formData} />;
      default:
        return <ParticipantTypeSelection formData={formData} setFormData={setFormData} nextStep={nextStep} />;
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.formWrapper}>
        {step <= 5 && (
            <ProgressBar currentStep={step} steps={steps} />
        )}
        <h1 className={styles.title}>
          {step <= 5 ? 'Tambah Anggota BPJS Baru' : 'Pendaftaran Berhasil'}
        </h1>
        {renderStep()}
      </div>
    </div>
  );
};

export default AddBpjsMember;
