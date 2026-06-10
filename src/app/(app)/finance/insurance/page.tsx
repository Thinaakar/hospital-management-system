'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus } from 'lucide-react';
import { CreateButton } from '@/components/ui/action-buttons';
import { cn } from '@/lib/utils';

interface InsuranceClaim {
  id: string;
  patient: string;
  provider: string;
  policyNum: string;
  claimAmount: number;
  approvedAmount: number;
  status: 'Submitted' | 'Under Review' | 'Approved' | 'Rejected' | 'Settled';
  dateSubmitted: string;
}

const mockClaims: InsuranceClaim[] = [
  { id: 'CLM-012', patient: 'Eleanor Whitfield', provider: 'Blue Cross Shield', policyNum: 'POL-9901A', claimAmount: 12500.00, approvedAmount: 11800.00, status: 'Approved', dateSubmitted: 'Jun 1, 2026' },
  { id: 'CLM-013', patient: 'Marcus Chen', provider: 'Aetna Health', policyNum: 'POL-3490X', claimAmount: 4500.00, approvedAmount: 0.00, status: 'Under Review', dateSubmitted: 'Jun 4, 2026' },
  { id: 'CLM-014', patient: 'Viktor Kozlov', provider: 'UnitedHealthcare', policyNum: 'POL-7729C', claimAmount: 8900.00, approvedAmount: 8900.00, status: 'Settled', dateSubmitted: 'May 28, 2026' }
];

const claimStatusStyle: Record<InsuranceClaim['status'], string> = {
  Submitted: 'badge-gold',
  'Under Review': 'badge-warning',
  Approved: 'badge-success',
  Rejected: 'badge-error',
  Settled: 'bg-ivory-100 text-ivory-500 badge'
};

export default function InsuranceClaimsPage() {
  const [search, setSearch] = useState('');

  const filtered = mockClaims.filter(c => c.patient.toLowerCase().includes(search.toLowerCase()) || c.provider.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Insurance Claims</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Submit claims, track claim approvals, and coordinate with healthcare payers</p>
        </div>
        <CreateButton
          title="Submit New Claim"
          description="File an insurance claim for patient services"
          submitLabel="Submit Claim"
          successMessage="Insurance claim submitted successfully"
          fields={[
            { name: 'patient', label: 'Patient Name', placeholder: 'Patient name', required: true },
            { name: 'provider', label: 'Insurance Provider', placeholder: 'e.g. Blue Cross Shield', required: true },
            { name: 'policyNum', label: 'Policy Number', placeholder: 'POL-XXXXX', required: true },
            { name: 'claimAmount', label: 'Claim Amount', type: 'number', placeholder: '0.00', required: true },
          ]}
        >
          <Plus size={16} /> Submit New Claim
        </CreateButton>
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text" placeholder="Search claims by patient or provider..."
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
              <th>Claim ID</th>
              <th>Patient</th>
              <th>Insurance Provider</th>
              <th>Policy No.</th>
              <th>Claimed Amount</th>
              <th>Approved Amount</th>
              <th>Submit Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((claim) => (
              <tr key={claim.id}>
                <td><span className="font-mono text-xs font-semibold text-primary">{claim.id}</span></td>
                <td className="text-sm font-heading font-semibold text-primary">{claim.patient}</td>
                <td className="text-sm text-primary font-heading font-medium">{claim.provider}</td>
                <td className="text-sm font-mono text-ivory-500">{claim.policyNum}</td>
                <td className="text-sm font-heading font-semibold text-primary">${claim.claimAmount.toFixed(2)}</td>
                <td className="text-sm font-heading font-semibold text-success-600">${claim.approvedAmount.toFixed(2)}</td>
                <td className="text-sm text-ivory-500 font-heading">{claim.dateSubmitted}</td>
                <td>
                  <span className={cn('badge text-[10px] font-heading font-semibold uppercase tracking-wider', claimStatusStyle[claim.status])}>
                    {claim.status}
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
