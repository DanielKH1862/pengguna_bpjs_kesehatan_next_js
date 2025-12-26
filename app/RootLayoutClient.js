'use client';

import { usePathname } from 'next/navigation';
import AduanKomplainChatButton from './components/AduanKomplainChatButton';

export default function RootLayoutClient({ children }) {
  const pathname = usePathname();
  const isAduanKomplainPage = pathname === '/aduan_komplain';

  return (
    <>
      <main>{children}</main>
      {!isAduanKomplainPage && <AduanKomplainChatButton />}
    </>
  );
}
