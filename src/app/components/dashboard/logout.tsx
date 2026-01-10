'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';

export default function LogoutButton() {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);

    try {
      const response = await fetch('/api/logout', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) {
        throw new Error('Logout request failed');
      }

      router.replace('/login');
      router.refresh();
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <button
      onClick={handleLogout}
      disabled={isLoggingOut}
      className="w-full flex items-center justify-between gap-3 px-4 py-3 text-white bg-red-700 hover:bg-red-600 rounded-lg border border-white/10 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
    >
      <span className="text-sm font-semibold tracking-wide">
        {isLoggingOut ? 'Signing out…' : 'Logout'}
      </span>
      <LogOut size={18} />
    </button>
  );
}