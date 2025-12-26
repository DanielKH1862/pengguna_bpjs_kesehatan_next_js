'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './dashboard.module.css';
import Link from 'next/link';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      router.push('/login');
    }
  }, [router]);

  if (!user) {
    return <div>Loading...</div>; // Or a proper loading spinner
  }

  return (
    <div className={styles.dashboardContainer}>
      <h1 className="text-center mb-20"> {user.username} Menggunakan BPJS Kesehatan</h1>
      
      <div className={styles.infoCardsGrid}>
        <img src="/images/tidak_minaj.jpeg" alt="BPJS Kesehatan" />
      </div>

      <div className={styles.actionsContainer}>
        <Link href="/completely_data" className={styles.button}>
          Lengkapi Data
        </Link>
        <Link href="/bpjs_card" className={styles.button}>
          Lihat Kartu BPJS
        </Link>
      </div>

    </div>
  );
}
