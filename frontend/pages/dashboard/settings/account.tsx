'use client';

import DashboardLayout from '../Layout';

export default function AccountPreferences() {
  return (
    <DashboardLayout
      title="Account Preferences"
      subtitle="Manage your account settings"
    >
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700">
        <h3 className="text-xl font-bold mb-6">Account Preferences</h3>
        <p className="text-slate-600 dark:text-slate-400">
          Account preferences page is under development.
        </p>
      </div>
    </DashboardLayout>
  );
}