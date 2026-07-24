'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppDispatch } from '@/store';
import { logout } from '@/store/slices/authSlice';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logout());
    router.push('/');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-indigo-900 text-white shadow-lg">
        <div className="p-6 border-b border-indigo-800">
          <h1 className="text-2xl font-bold">Ledger</h1>
        </div>
        <nav className="p-6 space-y-2">
          <Link
            href="/dashboard"
            className="block px-4 py-2 rounded hover:bg-indigo-800 transition"
          >
            Dashboard
          </Link>
          <Link
            href="/dashboard/entities"
            className="block px-4 py-2 rounded hover:bg-indigo-800 transition"
          >
            Entities
          </Link>
          <Link
            href="/dashboard/accounts"
            className="block px-4 py-2 rounded hover:bg-indigo-800 transition"
          >
            Accounts
          </Link>
          <Link
            href="/dashboard/transactions"
            className="block px-4 py-2 rounded hover:bg-indigo-800 transition"
          >
            Transactions
          </Link>
          <Link
            href="/dashboard/reports"
            className="block px-4 py-2 rounded hover:bg-indigo-800 transition"
          >
            Reports
          </Link>
        </nav>
        <div className="absolute bottom-0 w-64 p-6 border-t border-indigo-800">
          <button
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <div className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <h2 className="text-xl font-semibold text-gray-900">Dashboard</h2>
          </div>
        </div>
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
