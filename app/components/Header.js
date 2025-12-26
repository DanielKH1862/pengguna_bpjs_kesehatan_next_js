'use client';

import Link from 'next/link';
import { useAuthContext } from '../contexts/AuthContext';
import styles from './Header.module.css';

export default function Header() {
  const { user, logout } = useAuthContext();

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Link href="/">BPJS Kesehatan</Link>
      </div>
      <nav className={styles.nav}>
        {user ? (
          <>
            <Link href="/dashboard" className={styles.username}>Welcome, {user.username}</Link>
            <button onClick={logout} className={styles.button}>Logout</button>
          </>
        ) : (
          <>
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}
