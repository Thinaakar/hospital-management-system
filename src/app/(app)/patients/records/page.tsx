'use client';

import { motion } from 'framer-motion';
import { FileText, Search, Download, Eye, Calendar } from 'lucide-react';
import { LinkButton, ExportButton } from '@/components/ui/action-buttons';

const records = [
  { id: 'MR001', patient: 'Eleanor Whitfield', mrn: 'MRN-10045', type: 'Lab Report', description: 'Complete Blood Count', date: 'Jun 8, 2026', doctor: 'Dr. James Mitchell' },
  { id: 'MR002', patient: 'Marcus Chen', mrn: 'MRN-10046', type: 'Radiology', description: 'Knee MRI Scan', date: 'Jun 7, 2026', doctor: 'Dr. Sarah Palmer' },
  { id: 'MR003', patient: 'Isabella Rodriguez', mrn: 'MRN-10047', type: 'Surgery Report', description: 'Brain Biopsy Report', date: 'Jun 6, 2026', doctor: 'Dr. Aiden Foster' },
  { id: 'MR004', patient: 'Raj Patel', mrn: 'MRN-10050', type: 'Prescription', description: 'Updated cardiac medication plan', date: 'Jun 8, 2026', doctor: 'Dr. James Mitchell' },
  { id: 'MR005', patient: 'Sophie Laurent', mrn: 'MRN-10049', type: 'Discharge Summary', description: 'Post-treatment discharge summary', date: 'Jun 5, 2026', doctor: 'Dr. James Mitchell' },
];

const typeColor: Record<string, string> = {
  'Lab Report': 'bg-violet-50 text-violet-600 badge', Radiology: 'bg-blue-50 text-blue-600 badge',
  'Surgery Report': 'badge-error', Prescription: 'badge-gold', 'Discharge Summary': 'badge-success',
};


export default function MedicalRecordsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Records</h1>
        <p className="text-sm text-ivory-500 font-heading mt-1">Electronic health records and document management</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input type="text" placeholder="Search records by patient name, MRN, or document type..." className="input-premium pl-10" />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="glass-card overflow-hidden">
        <table className="table-premium">
          <thead><tr><th>Patient</th><th>MRN</th><th>Type</th><th>Description</th><th>Date</th><th>Actions</th></tr></thead>
          <tbody>
            {records.map((rec, i) => (
              <tr key={rec.id}>
                <td>
                  <span className="text-sm font-heading font-semibold text-primary">{rec.patient}</span>
                </td>
                <td><span className="font-mono text-xs text-ivory-500">{rec.mrn}</span></td>
                <td><span className={typeColor[rec.type] || 'badge-gold'}>{rec.type}</span></td>
                <td className="text-sm text-ivory-500">{rec.description}</td>
                <td className="text-sm text-ivory-500">{rec.date}</td>
                <td>
                  <div className="flex gap-1">
                    <LinkButton href="/emr" className="p-1.5 rounded-lg hover:bg-ivory-100 transition-colors">
                      <Eye size={14} className="text-ivory-400" />
                    </LinkButton>
                    <ExportButton
                      filename={`${rec.id}-record.csv`}
                      headers={['Patient', 'MRN', 'Type', 'Description', 'Date', 'Doctor']}
                      rows={[[rec.patient, rec.mrn, rec.type, rec.description, rec.date, rec.doctor]]}
                      className="p-1.5 rounded-lg hover:bg-ivory-100 transition-colors"
                    >
                      <Download size={14} className="text-ivory-400" />
                    </ExportButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
