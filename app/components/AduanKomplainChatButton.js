'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './AduanKomplainChatButton.module.css';

export default function AduanKomplainChatButton() {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);

  const handleChatClick = () => {
    router.push('/aduan_komplain');
  };

  return (
    <button
      onClick={handleChatClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={styles.chatButton}
      aria-label="Open chat support"
      title="Chat with support"
    >
      <svg
        className={styles.chatIcon}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      </svg>

      {isHovered && (
        <div className={styles.tooltip}>
          Chat dengan kami
        </div>
      )}
    </button>
  );
}
