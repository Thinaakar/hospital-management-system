'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Search, CheckCircle, AlertCircle, Clock, ShieldCheck, DollarSign, Pill } from 'lucide-react';
import { ConfirmButton } from '@/components/ui/action-buttons';
import { cn } from '@/lib/utils';

interface DischargePatient {
  id: string;
  name: string;
  mrn: string;
  room: string;
  dept: string;
  admissionDate: string;
  dischargeDate: string;
  clearance: { clinical: boolean; finance: boolean; pharmacy: boolean };
  status: 'Pending Clinical' | 'Pending Finance' | 'Pending Pharmacy' | 'Cleared' | 'Discharged';
}

const mockDischarges: DischargePatient[] = [
  { id: 'DC001', name: 'Sophie Laurent', mrn: 'MRN-10049', room: 'Onc-402', dept: 'Oncology', admissionDate: 'May 28', dischargeDate: 'Jun 8', clearance: { clinical: true, finance: true, pharmacy: true }, status: 'Cleared' },
  { id: 'DC002', name: 'Viktor Kozlov', mrn: 'MRN-10052', room: 'Gas-204', dept: 'Gastroenterology', admissionDate: 'Jun 4', dischargeDate: 'Jun 8', clearance: { clinical: true, finance: false, pharmacy: true }, status: 'Pending Finance' },
  { id: 'DC003', name: 'Marcus Chen', mrn: 'MRN-10046', room: 'Orth-112', dept: 'Orthopedics', admissionDate: 'Jun 3', dischargeDate: 'Jun 9', clearance: { clinical: false, finance: false, pharmacy: false }, status: 'Pending Clinical' },
  { id: 'DC004', name: 'Raj Patel', mrn: 'MRN-10050', room: 'Card-305', dept: 'Cardiology', admissionDate: 'Jun 7', dischargeDate: 'Jun 8', clearance: { clinical: true, finance: true, pharmacy: false }, status: 'Pending Pharmacy' },
];

export default function DischargeManagementPage() {
  const [filter, setFilter] = useState<'All' | 'Pending Clinical' | 'Pending Finance' | 'Pending Pharmacy' | 'Cleared'>('All');

  const filtered = mockDischarges.filter(p => filter === 'All' || p.status === filter);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Discharge Management</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Track patient discharge checklists, clinical summaries, and billing settlement</p>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Pending', value: '4' },
          { label: 'Clinical Clearances', value: '3 / 4', c: 'text-success' },
          { label: 'Finance Settlements', value: '2 / 4', c: 'text-warning' },
          { label: 'Ready to Leave', value: '1', c: 'text-gold' }
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} className="glass-card p-4 text-center">
            <p className={cn('text-2xl font-display font-bold', s.c || 'text-primary')}>{s.value}</p>
            <p className="text-[10px] text-ivory-500 font-heading mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {(['All', 'Pending Clinical', 'Pending Finance', 'Pending Pharmacy', 'Cleared'] as const).map((tab) => (
          <button key={tab} onClick={() => setFilter(tab)}
            className={cn('px-4 py-2.5 rounded-xl text-xs font-heading font-semibold transition-all duration-200',
              filter === tab ? 'bg-primary text-ivory' : 'bg-ivory-100/80 text-ivory-500 hover:bg-ivory-200/60'
            )}>
            {tab}
          </button>
        ))}
      </div>

      {/* Registry */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="glass-card overflow-hidden">
        <table className="table-premium">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Room & Dept</th>
              <th>Admission / Target</th>
              <th>Clinical Clear</th>
              <th>Finance Clear</th>
              <th>Pharmacy Clear</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((patient) => (
              <tr key={patient.id}>
                <td>
                  <div>
                    <p className="text-sm font-heading font-semibold text-primary">{patient.name}</p>
                    <p className="text-[10px] text-ivory-500 font-mono">{patient.mrn}</p>
                  </div>
                </td>
                <td>
                  <p className="text-sm font-medium text-primary">{patient.room}</p>
                  <p className="text-[10px] text-ivory-500">{patient.dept}</p>
                </td>
                <td>
                  <p className="text-sm text-primary">{patient.admissionDate} — {patient.dischargeDate}</p>
                  <p className="text-[10px] text-ivory-500">Target Discharge Date</p>
                </td>
                <td>
                  <div className="flex items-center gap-1">
                    {patient.clearance.clinical ? (
                      <span className="text-success flex items-center gap-1 text-xs"><CheckCircle size={14} /> Cleared</span>
                    ) : (
                      <span className="text-rose-500 flex items-center gap-1 text-xs"><Clock size={14} /> Pending</span>
                    )}
                  </div>
                </td>
                <td>
                  <div className="flex items-center gap-1">
                    {patient.clearance.finance ? (
                      <span className="text-success flex items-center gap-1 text-xs"><CheckCircle size={14} /> Settled</span>
                    ) : (
                      <span className="text-warning flex items-center gap-1 text-xs"><DollarSign size={14} /> Invoice Open</span>
                    )}
                  </div>
                </td>
                <td>
                  <div className="flex items-center gap-1">
                    {patient.clearance.pharmacy ? (
                      <span className="text-success flex items-center gap-1 text-xs"><CheckCircle size={14} /> Dispensed</span>
                    ) : (
                      <span className="text-warning flex items-center gap-1 text-xs"><Pill size={14} /> Pending Rx</span>
                    )}
                  </div>
                </td>
                <td>
                  <span className={cn('badge text-[10px] font-heading font-semibold',
                    patient.status === 'Cleared' ? 'badge-success' :
                    patient.status === 'Pending Clinical' ? 'badge-error' : 'badge-warning'
                  )}>
                    {patient.status}
                  </span>
                </td>
                <td>
                  {patient.clearance.clinical && patient.clearance.finance && patient.clearance.pharmacy ? (
                    <ConfirmButton
                      title="Process Checkout"
                      message={`Confirm discharge checkout for ${patient.name}?`}
                      successMessage={`${patient.name} checked out successfully`}
                      className="px-3.5 py-1.5 text-xs rounded-lg"
                    >
                      Process Checkout
                    </ConfirmButton>
                  ) : (
                    <button className="btn-gold px-3.5 py-1.5 text-xs rounded-lg disabled:opacity-50 disabled:pointer-events-none" disabled>
                      Process Checkout
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
