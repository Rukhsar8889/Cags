'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Activity, 
  Package, 
  Menu, 
  X,
  UploadCloud,
  Boxes
} from 'lucide-react';

import LogoutButton from './logout'; 
import Dashboard from './dashboard';
const navLinks = [
    { name: 'Dashboard', href: '/dashboard', icon: Dashboard },
  { name: 'Products', href: '/dashboard/products', icon: Boxes },
  { name: 'Tracking', href: '/dashboard/tracking', icon: Activity },
  { name: 'Contacts', href: '/dashboard/get_contacts', icon: Package },
  { name: 'Blogposts', href: '/dashboard/uploads', icon: UploadCloud },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Trigger */}
      <button 
        className="md:hidden fixed top-6 left-4 z-[60] p-2 
        bg-[#1a1a1a] text-white rounded-md 
        border border-white/10"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <aside className={`
        fixed md:static inset-y-0 left-0 z-50
        w-64 bg-[#1a1a1a] text-[#fff] transform 
        transition-transform duration-300 ease-in-out
        flex flex-col border-r border-white/5
        max-h-screen md:min-h-screen
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        

        {/* Navigation Links */}
        <nav className="px-2 py-2 space-y-2 overflow-y-auto">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg 
                  transition-all duration-200 group
                  ${isActive 
                    ? 'bg-[#000] text-white shadow-xl' 
                    : 'text-white hover:bg-[#000]'}
                `}
                onClick={() => setIsOpen(false)}
              >
                <span className="text-sm font-medium uppercase tracking-wide">{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout directly after menu */}
        <div className="px-4 pb-4 pt-2 border-t border-white/10">
          <LogoutButton />
        </div>

      </aside>

      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}