'use client';

import { useState } from 'react';
import { useRouter } from 'next/router';
import DashboardLayout from '../Layout';

export default function ProfileSettings() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  return (
    <DashboardLayout
      title="Profile Settings"
      subtitle="Manage your personal information"
    >
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700">
        <h3 className="text-xl font-bold mb-6">Profile Information</h3>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Profile settings page is under development.
        </p>
        <button
          onClick={() => router.push('/dashboard')}
          className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          Back to Dashboard
        </button>
      </div>
    </DashboardLayout>
  );
}