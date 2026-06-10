'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Pill, Search, Plus, FileText, CheckCircle, ShieldAlert } from 'lucide-react';
import { ConfirmButton } from '@/components/ui/action-buttons';
import { cn } from '@/lib/utils';

export default function TelemedicinePrescriptionPage() {
  const [selectedPharmacy, setSelectedPharmacy] = useState('cvs');

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Telehealth Online Prescriptions</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Digital Rx issuance, real-time drug interaction checks, and pharmacy routing</p>
        </div>
      </motion.div>

      {/* Prescription Console Split */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column: Form & Interaction Check */}
        <div className="xl:col-span-2 space-y-6">
          {/* Main Rx Form */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
            className="glass-card p-6 space-y-6">
            <h3 className="section-heading text-sm border-b border-ivory-200/50 pb-3">New Digital Rx Form</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] text-ivory-500 font-heading font-semibold uppercase tracking-wider block mb-1">Select Patient</label>
                <select className="input-premium py-2 text-xs">
                  <option>Eleanor Whitfield (MRN-10045)</option>
                  <option>Marcus Chen (MRN-10046)</option>
                  <option>Isabella Rodriguez (MRN-10047)</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] text-ivory-500 font-heading font-semibold uppercase tracking-wider block mb-1">Medication</label>
                <select className="input-premium py-2 text-xs">
                  <option>Metoprolol Succinate ER 50mg</option>
                  <option>Aspirin 81mg EC</option>
                  <option>Lisinopril 10mg</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-[10px] text-ivory-500 font-heading font-semibold uppercase tracking-wider block mb-1">Dosage</label>
                <input type="text" placeholder="e.g. 1 Tablet" className="input-premium py-2 text-xs" />
              </div>
              <div>
                <label className="text-[10px] text-ivory-500 font-heading font-semibold uppercase tracking-wider block mb-1">Frequency</label>
                <input type="text" placeholder="e.g. Once Daily" className="input-premium py-2 text-xs" />
              </div>
              <div>
                <label className="text-[10px] text-ivory-500 font-heading font-semibold uppercase tracking-wider block mb-1">Duration</label>
                <input type="text" placeholder="e.g. 90 Days" className="input-premium py-2 text-xs" />
              </div>
            </div>

            {/* Pharmacy routing */}
            <div>
              <label className="text-[10px] text-ivory-500 font-heading font-semibold uppercase tracking-wider block mb-2">Pharmacy Routing</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'cvs', name: 'CVS Pharmacy #4402', address: 'Broadway Ave, NY' },
                  { id: 'walgreens', name: 'Walgreens Specialty', address: '5th Ave, NY' },
                  { id: 'internal', name: 'MEDIXA Internal Pharmacy', address: 'Level 1, Main Lobby' }
                ].map((ph) => (
                  <button
                    key={ph.id}
                    onClick={() => setSelectedPharmacy(ph.id)}
                    className={cn(
                      'p-3 rounded-xl border text-left transition-all duration-300',
                      selectedPharmacy === ph.id
                        ? 'border-gold bg-gold/5 shadow-sm'
                        : 'border-ivory-200/50 hover:bg-ivory-100/30'
                    )}
                  >
                    <p className="text-xs font-heading font-bold text-primary">{ph.name}</p>
                    <p className="text-[9px] text-ivory-400 mt-0.5">{ph.address}</p>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interaction Check & Sign off */}
        <div className="space-y-6">
          {/* Interaction alerts */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="glass-card p-6 border-emerald-500/20 bg-emerald-500/5">
            <h3 className="text-sm font-heading font-bold text-emerald-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <CheckCircle size={16} /> Clinical Check
            </h3>
            <p className="text-xs text-emerald-800 leading-relaxed font-medium">
              No drug-drug or drug-allergy interactions detected for <strong>Metoprolol Succinate</strong> with patient <strong>Eleanor Whitfield</strong>.
            </p>
          </motion.div>

          {/* Verification checklist */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="glass-card p-6 space-y-4">
            <h3 className="section-heading text-sm">Sign & Route Prescription</h3>
            <div className="space-y-2 text-xs text-ivory-500">
              <div className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded border-ivory-300 text-gold focus:ring-gold" />
                <span>Verify patient identity & consent</span>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded border-ivory-300 text-gold focus:ring-gold" />
                <span>Verify dosage & duration plan</span>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded border-ivory-300 text-gold focus:ring-gold" />
                <span>Authorize secure digital signature</span>
              </div>
            </div>

            <ConfirmButton
              title="Authorize & Dispatch Rx"
              message="Confirm digital signature and route this prescription to the selected pharmacy?"
              confirmLabel="Authorize & Dispatch"
              successMessage="Prescription authorized and dispatched successfully"
              className="w-full text-center py-2.5 rounded-xl font-heading font-semibold text-xs tracking-wider mt-4"
            >
              Authorize & Dispatch Rx
            </ConfirmButton>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
