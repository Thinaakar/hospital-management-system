'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScanLine, Search, Plus, Calendar, Clock } from 'lucide-react';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { cn } from '@/lib/utils';

const scans = [
  { id: 'RAD001', patient: 'Isabella Rodriguez', scan: 'MRI Brain with Contrast', machine: 'MRI-01', status: 'In Progress', scheduled: '11:00 AM', radiologist: 'Dr. Kim Lee' },
  { id: 'RAD002', patient: 'Marcus Chen', scan: 'Knee X-Ray (AP/Lateral)', machine: 'XR-03', status: 'Completed', scheduled: '09:30 AM', radiologist: 'Dr. Kim Lee' },
  { id: 'RAD003', patient: 'Eleanor Whitfield', scan: 'Chest CT Scan', machine: 'CT-01', status: 'Scheduled', scheduled: '02:00 PM', radiologist: 'Dr. Susan Park' },
  { id: 'RAD004', patient: 'Raj Patel', scan: 'Echocardiogram', machine: 'US-02', status: 'Completed', scheduled: '08:00 AM', radiologist: 'Dr. Susan Park' },
];

const statusStyle: Record<string, string> = { 'In Progress': 'badge-warning', Completed: 'badge-success', Scheduled: 'badge-gold' };

export default function RadiologyPage() {
  const [search, setSearch] = useState('');

  const filtered = scans.filter(s => s.patient.toLowerCase().includes(search.toLowerCase()) || s.scan.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Radiology (RIS)</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Imaging services — X-Ray, MRI, CT, Ultrasound</p>
        </div>
        <ModuleCreateButton preset="radiologyOrder">
          <Plus size={16} /> Order Imaging
        </ModuleCreateButton>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[{ l: 'Machines Active', v: '6/8', c: 'text-success' }, { l: 'Scans Today', v: '24', c: 'text-primary' }, { l: 'Pending Reports', v: '7', c: 'text-warning' }].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.06 }} className="glass-card p-5 text-center">
            <p className={cn('text-2xl font-display font-bold', s.c)}>{s.v}</p>
            <p className="text-xs text-ivory-500 font-heading mt-1">{s.l}</p>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text" placeholder="Search radiology scans..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-premium pl-10"
          />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="glass-card overflow-hidden">
        <table className="table-premium">
          <thead><tr><th>ID</th><th>Patient</th><th>Scan Type</th><th>Machine</th><th>Radiologist</th><th>Time</th><th>Status</th></tr></thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id}>
                <td><span className="font-mono text-xs font-semibold">{s.id}</span></td>
                <td className="text-sm font-heading font-medium">{s.patient}</td>
                <td className="text-sm">{s.scan}</td>
                <td className="text-sm font-mono text-ivory-500">{s.machine}</td>
                <td className="text-sm text-ivory-500">{s.radiologist}</td>
                <td className="text-sm text-ivory-500">{s.scheduled}</td>
                <td><span className={statusStyle[s.status] || 'badge-gold'}>{s.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
