'use client';

import { useEffect, useState } from 'react';
import { Users } from 'lucide-react';
import { getAllPatients } from '@/lib/data/hms-data';
import { PageHeader } from '@/components/hms/page-header';
import { ClientOnly } from '@/components/ui/client-only';

export default function PatientReportsPage() {
  const [patients, setPatients] = useState<ReturnType<typeof getAllPatients>>([]);

  useEffect(() => {
    setPatients(getAllPatients());
  }, []);

  const byDept = patients.reduce<Record<string, number>>((acc, p) => {
    acc[p.department] = (acc[p.department] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <PageHeader title="Patient Reports" description="Registration and department distribution" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 flex items-center gap-4">
          <Users className="text-brand-600" size={24} />
          <div>
            <p className="text-2xl font-display font-bold text-primary">{patients.length}</p>
            <p className="text-xs text-ivory-500">Total patients</p>
          </div>
        </div>
        <div className="glass-card p-5">
          <p className="text-2xl font-display font-bold text-primary">
            {patients.filter((p) => p.status === 'Active' || p.status === 'Outpatient').length}
          </p>
          <p className="text-xs text-ivory-500">Active / outpatient</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-2xl font-display font-bold text-primary">
            {patients.filter((p) => p.status === 'Admitted').length}
          </p>
          <p className="text-xs text-ivory-500">Currently admitted</p>
        </div>
      </div>

      <ClientOnly fallback={<div className="glass-card h-48 animate-pulse" />}>
        <div className="glass-card overflow-hidden">
          <table className="table-premium">
            <thead>
              <tr>
                <th>Department</th>
                <th>Patients</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(byDept).map(([dept, count]) => (
                <tr key={dept}>
                  <td className="font-medium">{dept}</td>
                  <td>{count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ClientOnly>
    </div>
  );
}
