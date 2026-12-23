'use client';

import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import LoginPage from '@/components/LoginPage';
import CuritibaProximityMap from '@/components/CuritibaProximityMap';
import { useApp } from '@/context/AppContext';

export default function VagasRoute() {
  const { isAuthenticated } = useApp();

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {isAuthenticated && <Header />}
      {isAuthenticated && <Sidebar />}
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {!isAuthenticated ? <LoginPage /> : <CuritibaProximityMap />}
      </main>
    </div>
  );
}
