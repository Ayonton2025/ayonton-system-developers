'use client';

import DashboardLayout from '../Layout';

export default function NotificationSettings() {
  return (
    <DashboardLayout
      title="Notification Settings"
      subtitle="Manage your notification preferences"
    >
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700">
        <h3 className="text-xl font-bold mb-6">Notification Settings</h3>
        <p className="text-slate-600 dark:text-slate-400">
          Notification settings page is under development.
        </p>
      </div>
    </DashboardLayout>
  );
}