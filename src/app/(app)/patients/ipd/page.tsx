'use client';

import { motion } from 'framer-motion';
import { Bed, Plus, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { cn, getInitials } from '@/lib/utils';

const ipdPatients = [
  { id: 'IPD001', patient: 'Eleanor Whitfield', room: 'ICU-201', bed: 'B1', ward: 'ICU', admittedDate: 'Jun 1, 2026', doctor: 'Dr. James Mitchell', condition: 'Critical', daysAdmitted: 7 },
  { id: 'IPD002', patient: 'Raj Patel', room: '305-A', bed: 'B2', ward: 'Cardiology', admittedDate: 'Jun 7, 2026', doctor: 'Dr. James Mitchell', condition: 'Stable', daysAdmitted: 1 },
  { id: 'IPD003', patient: 'Isabella Rodriguez', room: 'ICU-105', bed: 'B3', ward: 'ICU', admittedDate: 'Jun 5, 2026', doctor: 'Dr. Aiden Foster', condition: 'Critical', daysAdmitted: 3 },
  { id: 'IPD004', patient: 'Viktor Kozlov', room: '210-B', bed: 'B1', ward: 'Gastroenterology', admittedDate: 'Jun 4, 2026', doctor: 'Dr. Aiden Foster', condition: 'Recovering', daysAdmitted: 4 },
];

const conditionColor: Record<string, string> = {
  Critical: 'badge-error', Stable: 'badge-success', Recovering: 'badge-gold',
};

const gradients = ['from-gold to-gold-600', 'from-blue-500 to-blue-600', 'from-violet-500 to-violet-600', 'from-emerald-500 to-emerald-600'];

export default function IPDPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">IPD Management</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Inpatient admission, monitoring, and discharge</p>
        </div>
        <ModuleCreateButton preset="admission">
          <Plus size={16} /> New Admission
        </ModuleCreateButton>
      </motion.div>

      {/* Ward Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[{ label: 'Total Admitted', value: 142, icon: <Bed size={16} /> }, { label: 'ICU Patients', value: 18, icon: <AlertTriangle size={16} className="text-error" /> }, { label: 'Stable', value: 98, icon: <CheckCircle2 size={16} className="text-success" /> }, { label: 'Discharges Today', value: 6, icon: <CheckCircle2 size={16} className="text-gold" /> }].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.06 }} className="glass-card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-ivory-100 flex items-center justify-center text-ivory-500">{s.icon}</div>
            <div>
              <p className="text-xl font-display font-bold text-primary">{s.value}</p>
              <p className="text-[10px] text-ivory-500 font-heading">{s.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* IPD Table */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="glass-card overflow-hidden">
        <table className="table-premium">
          <thead><tr><th>Patient</th><th>Room / Bed</th><th>Ward</th><th>Doctor</th><th>Admitted</th><th>Days</th><th>Condition</th></tr></thead>
          <tbody>
            {ipdPatients.map((p, i) => (
              <tr key={p.id} className="cursor-pointer">
                <td>
                  <div className="flex items-center gap-3">
                    <div className={cn('w-8 h-8 rounded-lg bg-gradient-to-br flex items-center justify-center text-white font-heading font-bold text-[10px]', gradients[i % gradients.length])}>{getInitials(p.patient)}</div>
                    <span className="text-sm font-heading font-semibold text-primary">{p.patient}</span>
                  </div>
                </td>
                <td className="text-sm font-mono text-ivory-500">{p.room} / {p.bed}</td>
                <td className="text-sm">{p.ward}</td>
                <td className="text-sm text-ivory-500">{p.doctor}</td>
                <td className="text-sm text-ivory-500">{p.admittedDate}</td>
                <td className="text-sm font-heading font-semibold text-primary">{p.daysAdmitted}</td>
                <td><span className={conditionColor[p.condition] || 'badge-gold'}>{p.condition}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
