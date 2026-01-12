"use client";

import React, { useEffect, useState } from 'react';
import { 
  FileText, 
  Package, 
  Activity, 
  MessageSquare, 
  TrendingUp, 
  AlertCircle 
} from 'lucide-react';

// --- Types ---
interface StatCardProps {
  title: string;
  count: number;
  icon: React.ReactNode;
  colorClass: string;
  bgClass: string;
}

// You can import these types from your other files if preferred
interface DashboardCardsProps {
  products?: any[];     // Passed from parent (Server Component)
  visitorLogs?: any[];  // Passed from parent (Server Component)
}

// --- Components ---

function StatCard({ title, count, icon, colorClass, bgClass }: StatCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-gray-900 p-6 shadow-md border border-gray-800 transition-all hover:shadow-xl hover:shadow-gray-900/50 hover:-translate-y-1">
      <div className="flex items-start justify-between">
        <div className="relative z-10">
          <p className="text-sm font-medium text-gray-400">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-white">
            {new Intl.NumberFormat('en-US').format(count)}
          </h3>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${bgClass} ${colorClass} transition-transform group-hover:scale-110`}>
          {icon}
        </div>
      </div>
      
      <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full ${bgClass} opacity-10 blur-xl transition-all group-hover:scale-150 group-hover:opacity-20`}></div>
      
      <div className="mt-4 flex items-center text-xs text-gray-500">
        <TrendingUp className="mr-1 h-3 w-3 text-emerald-500" />
        <span>Live data updated</span>
      </div>
    </div>
  );
}

function CardsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 p-6">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="animate-pulse rounded-2xl bg-gray-900 p-6 shadow-sm border border-gray-800 h-[140px]">
          <div className="flex justify-between">
            <div className="space-y-3">
              <div className="h-4 w-24 rounded bg-gray-800"></div>
              <div className="h-8 w-16 rounded bg-gray-800"></div>
            </div>
            <div className="h-12 w-12 rounded-xl bg-gray-800"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

// --- Main Component ---
export default function DashboardCards({ products = [], visitorLogs = [] }: DashboardCardsProps) {
  // We only manage state for the items we still need to fetch
  const [otherCounts, setOtherCounts] = useState({
    blogs: 0,
    contacts: 0,
    totalProducts: 0, // Initialize totalProducts here
  });
  const [loading, setLoading] = useState(true);

  // Calculate counts from Props immediately
  const visitorCount = visitorLogs.length;

  useEffect(() => {
    async function fetchOtherData() {
      try {
        // Only fetch the data we don't have via props
        const [blogRes, contactRes, productsTotalRes] = await Promise.allSettled([
          fetch('/api/blogs'),
          fetch('/api/get-contacts'),
          fetch('/components/dashboard'), // Fetch total products count
        ]);

        const newCounts = { ...otherCounts };

        // Process Blogs
        if (blogRes.status === 'fulfilled' && blogRes.value.ok) {
          const data = await blogRes.value.json();
          newCounts.blogs = Array.isArray(data) ? data.length : 0;
        }

        // Process Contacts
        if (contactRes.status === 'fulfilled' && contactRes.value.ok) {
          const data = await contactRes.value.json();
          // Handle { success: true, data: [] } or raw []
          newCounts.contacts = Array.isArray(data) ? data.length : (Array.isArray(data.data) ? data.data.length : 0);
        }

        // Process Total Products
        if (productsTotalRes.status === 'fulfilled' && productsTotalRes.value.ok) {
          const data = await productsTotalRes.value.json();
          newCounts.totalProducts = typeof data.total === 'number' ? data.total : 0;
        }

        setOtherCounts(newCounts);
      } catch (err) {
        console.error("Dashboard partial fetch error:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchOtherData();
  }, []);

  if (loading) {
    return <CardsSkeleton />;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 p-6">
      {/* 1. Products (From Props) */}
      <StatCard 
        title="Total Products" 
        count={otherCounts.totalProducts} 
        icon={<Package className="h-6 w-9" />}
        colorClass="text-blue-400"
        bgClass="bg-blue-500/10"
      />
      
      {/* 2. Blogs (From API) */}
      <StatCard 
        title="Active Blog Posts" 
        count={otherCounts.blogs} 
        icon={<FileText className="h-6 w-9" />}
        colorClass="text-purple-400"
        bgClass="bg-purple-500/10"
      />
      
      {/* 3. Visitors (From Props) */}
      <StatCard 
        title="Visitor Trackings" 
        count={visitorCount} 
        icon={<Activity className="h-6 w-9" />}
        colorClass="text-emerald-400"
        bgClass="bg-emerald-500/10"
      />
      
      {/* 4. Contacts (From API) */}
      <StatCard 
        title="Contact Messages" 
        count={otherCounts.contacts} 
        icon={<MessageSquare className="h-6 w-9" />}
        colorClass="text-amber-400"
        bgClass="bg-amber-500/10"
      />
    </div>
  );
}