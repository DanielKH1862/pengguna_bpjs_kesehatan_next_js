import styles from './forgot_password.module.css';
import Link from 'next/link';

export default function ForgotPasswordPage() {
  return (
    <div className="flex-center py-40" style={{ minHeight: '100vh' }}>
      <div className={styles.forgotPasswordCard}>
        <h1 className="text-center">Forgot Your Password?</h1>
        <p className="text-center mb-20">
          No problem. Enter your email address or User ID below and we'll send you instructions to reset your password.
        </p>

        <form>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email or User ID</label>
            <input type="text" id="email" name="email" placeholder="Enter your email or User ID" />
          </div>

          <button type="submit" className={styles.submitButton}>Send Reset Instructions</button>
        </form>

        <div className="text-center mt-20">
          <Link href="/login" className={styles.backToLoginLink}>
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
