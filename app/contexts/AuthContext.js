'use client';

import { createContext, useState, useEffect, useContext } from 'react';
import { useRouter } from 'next/navigation';
import { bpjsService } from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const handleStorageChange = () => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(null);
      }
    };

    handleStorageChange(); // Check on initial load

    window.addEventListener('storage', handleStorageChange);

    // Also listen for custom events for immediate feedback
    window.addEventListener('authChange', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('authChange', handleStorageChange);
    };
  }, []);

  const login = async (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', userData.token);
    localStorage.setItem('bpjs_token', userData.token); // Also store as bpjs_token for API service
    setUser(userData);
    window.dispatchEvent(new CustomEvent('authChange'));

    // Check if user has BPJS data and redirect accordingly
    if (userData.nik && userData.token) {
      try {
        const bpjsData = await bpjsService.getByNik(userData.nik);
        if (bpjsData) {
          router.push('/bpjs_card'); // Data exists, go to card
        } else {
          router.push('/dashboard'); // Data doesn't exist, go to dashboard
        }
      } catch (error) {
        console.error("Failed to check BPJS data", error);
        router.push('/dashboard'); // Default to dashboard on error
      }
    } else {
      router.push('/dashboard');
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('bpjs_token');
    setUser(null);
    window.dispatchEvent(new CustomEvent('authChange'));
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  return useContext(AuthContext);
}
