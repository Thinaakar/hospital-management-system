'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Pill, Search, ClipboardList, CheckCircle2, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ConfirmButton } from '@/components/ui/action-buttons';

interface PharmacyQueueItem {
  id: string;
  patient: string;
  mrn: string;
  medication: string;
  doctor: string;
  insuranceClearance: 'Cleared' | 'Pending' | 'Rejected';
  status: 'Awaiting Fill' | 'Dispensing' | 'Ready for Pick-up' | 'Completed';
  timeLogged: string;
}

const mockQueue: PharmacyQueueItem[] = [
  { id: 'PQ-901', patient: 'Eleanor Whitfield', mrn: 'MRN-10045', medication: 'Metoprolol Succinate ER 50mg x 90 Tabs', doctor: 'Dr. James Mitchell', insuranceClearance: 'Cleared', status: 'Awaiting Fill', timeLogged: '10:45 AM' },
  { id: 'PQ-902', patient: 'Marcus Chen', mrn: 'MRN-10046', medication: 'Ibuprofen 600mg x 30 Tabs', doctor: 'Dr. Sarah Palmer', insuranceClearance: 'Cleared', status: 'Dispensing', timeLogged: '11:15 AM' },
  { id: 'PQ-903', patient: 'Raj Patel', mrn: 'MRN-10050', medication: 'Clopidogrel 75mg x 90 Tabs', doctor: 'Dr. James Mitchell', insuranceClearance: 'Pending', status: 'Awaiting Fill', timeLogged: '11:30 AM' }
];

export default function PrescriptionProcessingPage() {
  const [search, setSearch] = useState('');

  const filtered = mockQueue.filter(q => q.patient.toLowerCase().includes(search.toLowerCase()) || q.medication.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Prescription Processing</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Dispensing queues, e-prescription checks, and patient pickup logs</p>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text" placeholder="Search pharmacy queue by patient or drug..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-premium pl-10"
          />
        </div>
      </motion.div>

      {/* Table queue */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="glass-card overflow-hidden">
        <table className="table-premium">
          <thead>
            <tr>
              <th>Queue ID</th>
              <th>Patient</th>
              <th>Prescription Medication</th>
              <th>Insurance Clear</th>
              <th>Doctor</th>
              <th>Log Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id}>
                <td><span className="font-mono text-xs font-semibold text-primary">{item.id}</span></td>
                <td>
                  <div>
                    <p className="text-sm font-heading font-semibold text-primary">{item.patient}</p>
                    <p className="text-[10px] text-ivory-500 font-mono">{item.mrn}</p>
                  </div>
                </td>
                <td>
                  <div className="flex items-center gap-2">
                    <Pill size={14} className="text-gold" />
                    <span className="text-sm font-heading font-medium text-primary">{item.medication}</span>
                  </div>
                </td>
                <td>
                  <span className={cn('badge text-[10px] font-heading font-semibold',
                    item.insuranceClearance === 'Cleared' ? 'badge-success' : 'badge-warning'
                  )}>{item.insuranceClearance}</span>
                </td>
                <td className="text-sm text-ivory-500">{item.doctor}</td>
                <td className="text-sm text-ivory-500 font-heading">{item.timeLogged}</td>
                <td>
                  <span className="badge bg-gold-50 text-gold-700">{item.status}</span>
                </td>
                <td>
                  <ConfirmButton
                    title="Dispense Prescription"
                    message={`Confirm dispensing ${item.medication} for ${item.patient}?`}
                    successMessage="Prescription dispensed successfully"
                    className="px-3 py-1.5 text-xs rounded-lg"
                  >
                    Dispense
                  </ConfirmButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
