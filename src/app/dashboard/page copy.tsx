import React from 'react';
import Sidebar from '@/app/components/dashboard/sidebar';
import DashboardCards from '../components/dashboard/DashboardCards';
 
// This is a Server Component
export default async function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1">
        <main className="w-full p-2">
          <DashboardCards />
        </main>
      </div>
    </div>
  );
}

