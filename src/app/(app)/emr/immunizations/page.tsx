'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Search, Plus, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ModuleCreateButton } from '@/components/ui/module-create-button';

interface Immunization {
  id: string;
  patient: string;
  mrn: string;
  vaccine: string;
  dose: string;
  dateAdministered: string;
  facility: string;
  batchNum: string;
}

const mockImmunizations: Immunization[] = [
  { id: 'IM001', patient: 'Eleanor Whitfield', mrn: 'MRN-10045', vaccine: 'Influenza (Fluarix Quadrivalent)', dose: '0.5 mL IM', dateAdministered: 'Oct 12, 2025', facility: 'MEDIXA Main Clinic', batchNum: 'FLX-8802A' },
  { id: 'IM002', patient: 'Eleanor Whitfield', mrn: 'MRN-10045', vaccine: 'Tdap (Adacel)', dose: '0.5 mL IM', dateAdministered: 'Feb 18, 2021', facility: 'MEDIXA Main Clinic', batchNum: 'TDP-4491X' },
  { id: 'IM003', patient: 'Marcus Chen', mrn: 'MRN-10046', vaccine: 'Hepatitis B (Engerix-B)', dose: '1.0 mL IM', dateAdministered: 'Mar 05, 2025', facility: 'Northside Health', batchNum: 'HEP-1029B' },
  { id: 'IM004', patient: 'Amara Osei', mrn: 'MRN-10051', vaccine: 'MMR (M-M-R II)', dose: '0.5 mL SC', dateAdministered: 'Jan 15, 2026', facility: 'MEDIXA Pediatrics', batchNum: 'MMR-7745C' }
];

export default function ImmunizationRecordsPage() {
  const [search, setSearch] = useState('');

  const filtered = mockImmunizations.filter(i => i.patient.toLowerCase().includes(search.toLowerCase()) || i.vaccine.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Immunization Records</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Vaccination ledgers, antibody tracking, and compliance logs</p>
        </div>
        <ModuleCreateButton preset="immunization">
          <Plus size={16} /> Administer Vaccine
        </ModuleCreateButton>
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text" placeholder="Search immunizations by patient name or vaccine..."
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
              <th>Vaccine Name</th>
              <th>Dose / Route</th>
              <th>Date Administered</th>
              <th>Facility</th>
              <th>Batch / Lot No.</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id}>
                <td>
                  <div>
                    <p className="text-sm font-heading font-semibold text-primary">{item.patient}</p>
                    <p className="text-[10px] text-ivory-500 font-mono">{item.mrn}</p>
                  </div>
                </td>
                <td className="text-sm font-heading font-semibold text-primary">
                  <div className="flex items-center gap-2 text-gold-600">
                    <ShieldCheck size={16} className="text-success" />
                    {item.vaccine}
                  </div>
                </td>
                <td className="text-sm text-primary">{item.dose}</td>
                <td className="text-sm text-ivory-500 font-heading">{item.dateAdministered}</td>
                <td className="text-sm text-ivory-500">{item.facility}</td>
                <td>
                  <span className="font-mono text-xs text-ivory-500 font-semibold bg-ivory-100 px-2 py-0.5 rounded">
                    {item.batchNum}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
