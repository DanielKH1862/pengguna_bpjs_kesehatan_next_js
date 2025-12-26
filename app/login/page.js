'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import styles from './login.module.css';
import Link from 'next/link';
import { useAuthContext } from '../contexts/AuthContext';
import ReCAPTCHA from 'react-google-recaptcha';
import { authService } from '../services/api';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthContext();
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // reCAPTCHA state
  const [captchaToken, setCaptchaToken] = useState(null);
  const [captchaError, setCaptchaError] = useState(null);
  const recaptchaRef = useRef(null);

  const handleCaptchaChange = (token) => {
    setCaptchaToken(token);
    setCaptchaError(null);
  };

  const handleCaptchaExpired = () => {
    setCaptchaToken(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setCaptchaError(null);

    // Validate captcha before submission
    if (!captchaToken) {
      setCaptchaError('Please verify you are not a robot');
      setIsSubmitting(false);
      return;
    }

    try {
      const data = await authService.login(emailOrPhone, password, captchaToken);

      login({
        token: data.token,
        username: data.username,
        role: data.role,
        nik: data.nik
      });

    } catch (err) {
      // Reset captcha on error
      if (recaptchaRef.current) {
        recaptchaRef.current.reset();
      }
      setCaptchaToken(null);
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-center py-40" style={{ minHeight: '100vh' }}>
      <div className={styles.loginCard}>
        <h1 className="text-center">Login to BPJS Kesehatan</h1>
        <p className="text-center mb-20">Access your healthcare services easily and securely.</p>

        <form onSubmit={handleSubmit}>
          {error && <p className={styles.error}>{error}</p>}
          <div className={styles.formGroup}>
            <label htmlFor="emailOrPhone">Email/Phone Number/Full Name</label>
            <input
              type="text"
              id="emailOrPhone"
              name="emailOrPhone"
              placeholder="Enter your email or phone number or full name"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password">Password</label>
            <div className={styles.passwordWrapper}>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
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

          <button type="submit" className={styles.loginButton} disabled={isSubmitting}>
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <div className="text-center" style={{ marginTop: '1rem' }}>
          <Link href="/register" className={styles.loginButton} style={{ textDecoration: 'none' }}>Register</Link>
        </div>

        <div className="text-center mt-20">
          <Link href="/forgot_password" className={styles.forgotPasswordLink}>Forgot Password?</Link>
        </div>


      </div>
    </div>
  );
}