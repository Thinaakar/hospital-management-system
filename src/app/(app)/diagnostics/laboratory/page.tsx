'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Search, Clock, CheckCircle2, AlertTriangle, Plus } from 'lucide-react';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { cn } from '@/lib/utils';

const labTests = [
  { id: 'LAB001', patient: 'Eleanor Whitfield', test: 'Complete Blood Count', priority: 'Urgent', status: 'Processing', ordered: '10:30 AM', doctor: 'Dr. James Mitchell' },
  { id: 'LAB002', patient: 'Marcus Chen', test: 'Lipid Profile', priority: 'Normal', status: 'Completed', ordered: '09:15 AM', doctor: 'Dr. Sarah Palmer' },
  { id: 'LAB003', patient: 'Isabella Rodriguez', test: 'MRI Brain + Contrast', priority: 'Urgent', status: 'Pending Sample', ordered: '08:45 AM', doctor: 'Dr. Aiden Foster' },
  { id: 'LAB004', patient: 'Raj Patel', test: 'Cardiac Enzymes Panel', priority: 'Urgent', status: 'Processing', ordered: '07:30 AM', doctor: 'Dr. James Mitchell' },
  { id: 'LAB005', patient: 'David Okonkwo', test: 'Skin Biopsy', priority: 'Normal', status: 'Completed', ordered: '11:00 AM', doctor: 'Dr. Priya Sharma' },
  { id: 'LAB006', patient: 'Viktor Kozlov', test: 'Liver Function Test', priority: 'High', status: 'Processing', ordered: '08:00 AM', doctor: 'Dr. Aiden Foster' },
];

const statusStyle: Record<string, string> = {
  Processing: 'badge-warning', Completed: 'badge-success', 'Pending Sample': 'badge-error',
};
const priorityStyle: Record<string, string> = {
  Urgent: 'text-error font-semibold', High: 'text-warning font-semibold', Normal: 'text-ivory-500',
};

export default function LabPage() {
  const [search, setSearch] = useState('');

  const filtered = labTests.filter(t => t.patient.toLowerCase().includes(search.toLowerCase()) || t.test.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Lab Reports</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Lab test orders, processing, and results</p>
        </div>
        <ModuleCreateButton preset="labReport">
          <Plus size={16} /> New Test Order
        </ModuleCreateButton>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[{ label: 'Pending', value: 12, color: 'text-warning', icon: <Clock size={16} /> }, { label: 'Processing', value: 8, color: 'text-blue-500', icon: <FlaskConical size={16} /> }, { label: 'Completed Today', value: 45, color: 'text-success', icon: <CheckCircle2 size={16} /> }].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.06 }} className="glass-card p-5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-ivory-100 flex items-center justify-center text-ivory-500">{s.icon}</div>
            <div>
              <p className={cn('text-xl font-display font-bold', s.color)}>{s.value}</p>
              <p className="text-[10px] text-ivory-500 font-heading">{s.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text" placeholder="Search lab tests..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-premium pl-10"
          />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="glass-card overflow-hidden">
        <table className="table-premium">
          <thead><tr><th>Test ID</th><th>Patient</th><th>Test</th><th>Priority</th><th>Ordered</th><th>Doctor</th><th>Status</th></tr></thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.id} className="cursor-pointer">
                <td><span className="font-mono text-xs font-semibold text-primary">{t.id}</span></td>
                <td className="text-sm font-heading font-medium">{t.patient}</td>
                <td className="text-sm">{t.test}</td>
                <td><span className={cn('text-xs font-heading', priorityStyle[t.priority])}>{t.priority}</span></td>
                <td className="text-sm text-ivory-500">{t.ordered}</td>
                <td className="text-sm text-ivory-500">{t.doctor}</td>
                <td><span className={statusStyle[t.status] || 'badge-gold'}>{t.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
