'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Search, Plus, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ModuleCreateButton } from '@/components/ui/module-create-button';

interface Allergy {
  id: string;
  patient: string;
  mrn: string;
  substance: string;
  type: 'Drug' | 'Food' | 'Environmental' | 'Latex';
  severity: 'Severe (Anaphylaxis)' | 'Moderate' | 'Mild';
  reactions: string;
}

const mockAllergies: Allergy[] = [
  { id: 'ALG001', patient: 'Eleanor Whitfield', mrn: 'MRN-10045', substance: 'Penicillin', type: 'Drug', severity: 'Severe (Anaphylaxis)', reactions: 'Hives, swelling of throat, shortness of breath.' },
  { id: 'ALG002', patient: 'Isabella Rodriguez', mrn: 'MRN-10047', substance: 'Sulfa Drugs', type: 'Drug', severity: 'Severe (Anaphylaxis)', reactions: 'Severe skin rash, Steven-Johnson syndrome risk.' },
  { id: 'ALG003', patient: 'Isabella Rodriguez', mrn: 'MRN-10047', substance: 'Aspirin', type: 'Drug', severity: 'Moderate', reactions: 'Nausea, bronchospasm.' },
  { id: 'ALG004', patient: 'Sophie Laurent', mrn: 'MRN-10049', substance: 'Latex', type: 'Latex', severity: 'Moderate', reactions: 'Contact dermatitis, local swelling.' },
  { id: 'ALG005', patient: 'Raj Patel', mrn: 'MRN-10050', substance: 'Ibuprofen', type: 'Drug', severity: 'Mild', reactions: 'Stomach irritation, minor rash.' }
];

const severityStyle: Record<Allergy['severity'], string> = {
  'Severe (Anaphylaxis)': 'badge-error',
  Moderate: 'badge-warning',
  Mild: 'bg-blue-50 text-blue-600 badge'
};

export default function AllergiesPage() {
  const [search, setSearch] = useState('');

  const filtered = mockAllergies.filter(a => a.patient.toLowerCase().includes(search.toLowerCase()) || a.substance.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Allergies & Sensitivities</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Real-time prescription drug alerts, severe reactions index, and allergen alerts</p>
        </div>
        <ModuleCreateButton
          preset="allergy"
          className="bg-rose-600 hover:bg-rose-700 text-white"
        >
          <AlertTriangle size={16} /> Log Critical Allergy
        </ModuleCreateButton>
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text" placeholder="Search allergies by patient name or allergen substance..."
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
              <th>Patient</th>
              <th>Allergen Substance</th>
              <th>Type</th>
              <th>Severity</th>
              <th>Symptoms & Reactions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((alg) => (
              <tr key={alg.id}>
                <td>
                  <div>
                    <p className="text-sm font-heading font-semibold text-primary">{alg.patient}</p>
                    <p className="text-[10px] text-ivory-500 font-mono">{alg.mrn}</p>
                  </div>
                </td>
                <td className="text-sm font-heading font-semibold text-primary">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                    {alg.substance}
                  </div>
                </td>
                <td className="text-sm text-ivory-500 font-heading">{alg.type}</td>
                <td>
                  <span className={severityStyle[alg.severity]}>{alg.severity}</span>
                </td>
                <td className="text-sm text-ivory-500 max-w-sm truncate" title={alg.reactions}>{alg.reactions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
