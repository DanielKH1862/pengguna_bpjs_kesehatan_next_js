'use client';

import { useRouter } from 'next/navigation';
import styles from './register.module.css';
import { useState, useRef, useCallback } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const [formData, setFormData] = useState({
    nik: '',
    username: '',
    dateOfBirth: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // KTP API state
  const [isLoadingKtp, setIsLoadingKtp] = useState(false);
  const [ktpFound, setKtpFound] = useState(null); // null = not searched, true = found, false = not found

  // Password visibility state
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // reCAPTCHA state
  const [captchaToken, setCaptchaToken] = useState(null);
  const [captchaError, setCaptchaError] = useState(null);
  const recaptchaRef = useRef(null);

  // Function to fetch KTP data by NIK
  const fetchKtpData = useCallback(async (nik) => {
    if (nik.length !== 16) {
      setKtpFound(null);
      return;
    }

    setIsLoadingKtp(true);
    setError(null);

    try {
      const response = await fetch('https://ktp.chasouluix.biz.id/api/ktp/all');

      if (!response.ok) {
        throw new Error('Gagal mengambil data KTP');
      }

      const result = await response.json();

      if (result.success && result.data) {
        // Find matching NIK in the data
        const ktpData = result.data.find(item => item.nik === nik);

        if (ktpData) {
          setKtpFound(true);
          // Auto-fill form data from KTP
          setFormData(prev => ({
            ...prev,
            username: ktpData.nama_lengkap || prev.username,
            dateOfBirth: ktpData.tanggal_lahir || prev.dateOfBirth,
            phoneNumber: ktpData.no_telepon || prev.phoneNumber,
            email: ktpData.user_email || prev.email,
          }));
        } else {
          setKtpFound(false);
        }
      } else {
        setKtpFound(false);
      }
    } catch (err) {
      console.error('Error fetching KTP data:', err);
      setKtpFound(false);
      setError('Gagal mengambil data KTP. Silakan isi data secara manual.');
    } finally {
      setIsLoadingKtp(false);
    }
  }, []);

  const handleCaptchaChange = (token) => {
    setCaptchaToken(token);
    setCaptchaError(null);
  };

  const handleCaptchaExpired = () => {
    setCaptchaToken(null);
  };

  const handleChange = (e) => {
    setError(null); // Clear error on change
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Auto-fetch KTP data when NIK is 16 digits
    if (name === 'nik' && value.length === 16) {
      fetchKtpData(value);
    } else if (name === 'nik' && value.length < 16) {
      setKtpFound(null);
    }
  };

  const nextStep = () => {
    setError(null);
    if (step === 1) {
      if (!formData.nik || !formData.username || !formData.dateOfBirth) {
        setError('Please fill in all personal information fields.');
        return;
      }
    } else if (step === 2) {
      if (!formData.email && !formData.phoneNumber) {
        setError('Please provide either an email or a phone number.');
        return;
      }
    }
    setStep((prev) => prev + 1);
  };
  const prevStep = () => {
    setError(null);
    setCaptchaError(null);
    setStep((prev) => prev - 1);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setCaptchaError(null);

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords don't match.");
      return;
    }
    if (!formData.password) {
      setError('Password is required.');
      return;
    }

    // Validate captcha before submission
    if (!captchaToken) {
      setCaptchaError('Please verify you are not a robot');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:5189/api/Auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nik: formData.nik,
          username: formData.username,
          dateOfBirth: formData.dateOfBirth,
          email: formData.email,
          phoneNumber: formData.phoneNumber,
          password: formData.password,
          captchaToken: captchaToken,
        }),
      });

      if (!response.ok) {
        let errorMessage = 'Something went wrong';
        try {
          const text = await response.text();
          if (text) {
            const errorData = JSON.parse(text);
            errorMessage = errorData.message || errorMessage;
          }
        } catch (parseError) {
          console.error('Error parsing response:', parseError);
        }

        // Reset captcha on error
        if (recaptchaRef.current) {
          recaptchaRef.current.reset();
        }
        setCaptchaToken(null);

        throw new Error(errorMessage);
      }

      // Parse successful response
      const data = await response.json();
      console.log('Registration successful:', data);
      router.push('/login');

    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    let isNextDisabled = false;
    switch (step) {
      case 1:
        isNextDisabled = !formData.nik || !formData.username || !formData.dateOfBirth || isLoadingKtp;
        return (
          <>
            <h2 className="text-center">Personal Information</h2>
            <p className="text-center mb-20">Please enter your personal details.</p>
            <div className={styles.formGroup}>
              <label htmlFor="nik">National Identification Number (NIK)</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  id="nik"
                  name="nik"
                  placeholder="Enter your 16-digit NIK"
                  value={formData.nik}
                  onChange={handleChange}
                  maxLength={16}
                  style={{ paddingRight: isLoadingKtp ? '40px' : undefined }}
                />
                {isLoadingKtp && (
                  <span style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#6b7280'
                  }}>
                    ⏳
                  </span>
                )}
              </div>
              {ktpFound === true && (
                <p style={{ color: '#10b981', fontSize: '0.875rem', marginTop: '4px' }}>
                  ✓ Data KTP ditemukan! Form telah diisi otomatis.
                </p>
              )}
              {ktpFound === false && (
                <p style={{ color: '#f59e0b', fontSize: '0.875rem', marginTop: '4px' }}>
                  ⚠ NIK tidak ditemukan. Silakan isi data secara manual.
                </p>
              )}
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="username">Full Name {ktpFound && <span style={{ color: '#10b981', fontSize: '0.75rem' }}>(Auto-filled)</span>}</label>
              <input
                type="text"
                id="username"
                name="username"
                placeholder="Enter your full name"
                value={formData.username}
                onChange={handleChange}
                style={ktpFound ? { backgroundColor: '#f0fdf4', borderColor: '#10b981' } : {}}
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="dateOfBirth">Date of Birth {ktpFound && <span style={{ color: '#10b981', fontSize: '0.75rem' }}>(Auto-filled)</span>}</label>
              <input
                type="date"
                id="dateOfBirth"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                style={ktpFound ? { backgroundColor: '#f0fdf4', borderColor: '#10b981' } : {}}
              />
            </div>
            <div className={styles.navigationButtons}>
              <button type="button" onClick={nextStep} disabled={isNextDisabled}>Next</button>
            </div>
          </>
        );
      case 2:
        isNextDisabled = !formData.email && !formData.phoneNumber;
        return (
          <>
            <h2 className="text-center">Contact Information</h2>
            <p className="text-center mb-20">How can we contact you?</p>
            <div className={styles.formGroup}>
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" placeholder="Enter your email address" value={formData.email} onChange={handleChange} />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="phoneNumber">Phone Number</label>
              <input type="text" id="phoneNumber" name="phoneNumber" placeholder="Enter your active phone number" value={formData.phoneNumber} onChange={handleChange} />
            </div>
            <div className={styles.navigationButtons}>
              <button type="button" onClick={prevStep}>Previous</button>
              <button type="button" onClick={nextStep} disabled={isNextDisabled}>Next</button>
            </div>
          </>
        );
      case 3:
        return (
          <>
            <h2 className="text-center">Account Details</h2>
            <p className="text-center mb-20">Create your secure account password.</p>
            <div className={styles.formGroup}>
              <label htmlFor="password">Password</label>
              <div className={styles.passwordWrapper}>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Enter a strong password"
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className={styles.eyeButton}
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className={styles.passwordWrapper}>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className={styles.eyeButton}
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {/* Google reCAPTCHA v2 Widget */}
            <div className={styles.formGroup} style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
                onChange={handleCaptchaChange}
                onExpired={handleCaptchaExpired}
              />
            </div>
            {captchaError && <p className={styles.error} style={{ textAlign: 'center' }}>{captchaError}</p>}

            <div className={styles.navigationButtons}>
              <button type="button" onClick={prevStep}>Previous</button>
              <button type="submit" className={styles.registerButton} disabled={isSubmitting}>
                {isSubmitting ? 'Registering...' : 'Register'}
              </button>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex-center py-40" style={{ minHeight: '100vh' }}>
      <div className={styles.registerCard}>
        <div className={styles.stepIndicator}>
          <span className={`${styles.step} ${step === 1 ? styles.active : ''}`}>1</span>
          <span className={`${styles.step} ${step === 2 ? styles.active : ''}`}>2</span>
          <span className={`${styles.step} ${step === 3 ? styles.active : ''}`}>3</span>
        </div>
        <form onSubmit={handleSubmit}>
          {error && <p className={styles.error}>{error}</p>}
          {renderStep()}
        </form>
      </div>
    </div>
  );
}