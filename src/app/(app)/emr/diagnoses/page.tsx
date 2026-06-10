'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Plus, Search, CheckCircle, AlertTriangle, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ModuleCreateButton } from '@/components/ui/module-create-button';

const initialDiagnoses = [
  { id: 'DX-1002', patient: 'Eleanor Whitfield', mrn: 'MRN-10045', code: 'I10', term: 'Essential (primary) hypertension', category: 'Cardiovascular', severity: 'Chronic', onset: 'Jan 2024', status: 'Active', doctor: 'Dr. James Mitchell' },
  { id: 'DX-1003', patient: 'Eleanor Whitfield', mrn: 'MRN-10045', code: 'E11.9', term: 'Type 2 diabetes mellitus without complications', category: 'Endocrine', severity: 'Chronic', onset: 'May 2023', status: 'Active', doctor: 'Dr. James Mitchell' },
  { id: 'DX-1004', patient: 'Marcus Chen', mrn: 'MRN-10046', code: 'M23.22', term: 'Tear of meniscus, current injury', category: 'Orthopedics', severity: 'Acute', onset: 'Jun 2026', status: 'Active', doctor: 'Dr. Sarah Palmer' },
  { id: 'DX-1005', patient: 'Isabella Rodriguez', mrn: 'MRN-10047', code: 'C71.9', term: 'Malignant neoplasm of brain, unspecified', category: 'Neurology', severity: 'Critical', onset: 'Apr 2026', status: 'Active', doctor: 'Dr. Aiden Foster' },
  { id: 'DX-1006', patient: 'Sophie Laurent', mrn: 'MRN-10049', code: 'C50.9', term: 'Malignant neoplasm of breast, unspecified', category: 'Oncology', severity: 'Chronic', onset: 'Sep 2025', status: 'Resolved', doctor: 'Dr. James Mitchell' },
  { id: 'DX-1007', patient: 'Raj Patel', mrn: 'MRN-10050', code: 'I25.1', term: 'Atherosclerotic heart disease of native coronary artery', category: 'Cardiovascular', severity: 'Chronic', onset: 'Oct 2022', status: 'Active', doctor: 'Dr. James Mitchell' },
];

const severityColors: Record<string, string> = {
  Critical: 'badge-error',
  Acute: 'badge-warning',
  Chronic: 'badge-gold',
  Mild: 'bg-blue-50 text-blue-600 badge',
};

export default function DiagnosesPage() {
  const [search, setSearch] = useState('');

  const filtered = initialDiagnoses.filter(d => 
    d.patient.toLowerCase().includes(search.toLowerCase()) || 
    d.code.toLowerCase().includes(search.toLowerCase()) || 
    d.term.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Diagnosis</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">ICD-10 clinical coding, severity index, and chronicity statuses</p>
        </div>
        <ModuleCreateButton preset="diagnosis">
          <Plus size={16} /> Log Diagnosis
        </ModuleCreateButton>
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text" placeholder="Search diagnoses by patient, ICD-10 code, or description..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-premium pl-10"
          />
        </div>
      </motion.div>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="glass-card overflow-hidden">
        <table className="table-premium">
          <thead>
            <tr>
              <th>ICD-10</th>
              <th>Diagnosis Description</th>
              <th>Patient & MRN</th>
              <th>Severity</th>
              <th>Onset</th>
              <th>Status</th>
              <th>Physician</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((diag) => (
              <tr key={diag.id}>
                <td>
                  <span className="font-mono text-xs font-bold text-primary bg-ivory-100 px-2 py-1 rounded">
                    {diag.code}
                  </span>
                </td>
                <td>
                  <div>
                    <p className="text-sm font-heading font-semibold text-primary">{diag.term}</p>
                    <p className="text-[10px] text-ivory-500">{diag.category}</p>
                  </div>
                </td>
                <td>
                  <div>
                    <p className="text-sm font-heading font-semibold text-primary">{diag.patient}</p>
                    <p className="text-[10px] text-ivory-400 font-mono">{diag.mrn}</p>
                  </div>
                </td>
                <td>
                  <span className={severityColors[diag.severity] || 'badge-gold'}>{diag.severity}</span>
                </td>
                <td className="text-sm text-ivory-500 font-heading">{diag.onset}</td>
                <td>
                  <span className={cn('badge text-[10px] font-heading font-semibold', diag.status === 'Active' ? 'badge-error' : 'badge-success')}>
                    {diag.status}
                  </span>
                </td>
                <td className="text-sm text-ivory-500">{diag.doctor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
