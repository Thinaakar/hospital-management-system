'use client';

import { useEffect, useState } from 'react';
import QuickActions from '@/components/dashboard/quick-actions';
import ActivityFeed from '@/components/dashboard/activity-feed';
import UpcomingAppointments from '@/components/dashboard/upcoming-appointments';
import { DashboardReports } from '@/components/dashboard/dashboard-reports';
import { WorkflowBanner } from '@/components/hms/workflow-banner';
import { PageHeader } from '@/components/hms/page-header';
import { getAllAppointments, getAllPatients, getBillingStats } from '@/lib/data/hms-data';
import { getLowStockItems } from '@/lib/data/hms-records';

export default function DashboardPage() {
  const [stats, setStats] = useState({ patients: 0, appointments: 0, outstanding: 0, lowStock: 0 });

  useEffect(() => {
    setStats({
      patients: getAllPatients().length,
      appointments: getAllAppointments().filter((a) => a.date === new Date().toISOString().slice(0, 10)).length,
      outstanding: getBillingStats().outstanding,
      lowStock: getLowStockItems().length,
    });
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Hospital overview — patients, appointments, billing, and alerts"
      />

      <WorkflowBanner compact />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Patients', value: stats.patients },
          { label: 'Appointments Today', value: stats.appointments },
          { label: 'Outstanding Billing', value: `$${stats.outstanding.toLocaleString()}` },
          { label: 'Low Stock Items', value: stats.lowStock },
        ].map((s) => (
          <div key={s.label} className="glass-card p-5">
            <p className="text-2xl font-display font-bold text-brand-700">{s.value}</p>
            <p className="text-xs text-ivory-500 font-heading mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-10 gap-6">
        <div className="xl:col-span-7">
          <UpcomingAppointments />
        </div>
        <div className="xl:col-span-3">
          <QuickActions />
        </div>
      </div>

      <ActivityFeed />

      <DashboardReports />
    </div>
  );
}
