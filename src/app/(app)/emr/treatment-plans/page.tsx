'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Plus, Search, Calendar, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ModuleCreateButton } from '@/components/ui/module-create-button';

const plans = [
  { id: 'TP-201', patient: 'Eleanor Whitfield', mrn: 'MRN-10045', diagnosis: 'Hypertension Management', goal: 'Reduce systolic BP below 130 mmHg within 3 months', progress: 65, started: 'Jan 15, 2026', nextReview: 'Jun 15, 2026', owner: 'Dr. James Mitchell' },
  { id: 'TP-202', patient: 'Marcus Chen', mrn: 'MRN-10046', diagnosis: 'Post-ACL Tear Rehab', goal: 'Restore full range of motion, initiate light weight training', progress: 40, started: 'Jun 5, 2026', nextReview: 'Jul 05, 2026', owner: 'Dr. Sarah Palmer' },
  { id: 'TP-203', patient: 'Isabella Rodriguez', mrn: 'MRN-10047', diagnosis: 'Glioblastoma Treatment', goal: 'Cycles of chemotherapy & post-operative radiotherapeutic care', progress: 15, started: 'May 10, 2026', nextReview: 'Jun 22, 2026', owner: 'Dr. Aiden Foster' },
];

export default function TreatmentPlansPage() {
  const [search, setSearch] = useState('');

  const filtered = plans.filter(p => p.patient.toLowerCase().includes(search.toLowerCase()) || p.diagnosis.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Clinical Treatment Plans</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Multi-stage care blueprints, therapeutic objectives, and compliance milestones</p>
        </div>
        <ModuleCreateButton preset="treatmentPlan">
          <Plus size={16} /> Create Plan
        </ModuleCreateButton>
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text" placeholder="Search plans by patient or diagnosis..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-premium pl-10"
          />
        </div>
      </motion.div>

      {/* Grid of Plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((plan, i) => (
          <motion.div key={plan.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.06 }} className="glass-card-hover p-6 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="font-mono text-[10px] font-bold text-ivory-400 bg-ivory-100 px-2 py-0.5 rounded">
                    {plan.id}
                  </span>
                  <h3 className="font-heading font-bold text-base text-primary mt-2">{plan.diagnosis}</h3>
                  <p className="text-xs text-ivory-500 font-heading">Patient: <span className="font-semibold text-primary">{plan.patient}</span> ({plan.mrn})</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-ivory-400 font-heading">Progress</p>
                  <p className="text-lg font-display font-bold text-gold-600">{plan.progress}%</p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-ivory-100 rounded-full h-1.5 mb-6">
                <div className="bg-gold h-1.5 rounded-full" style={{ width: `${plan.progress}%` }} />
              </div>

              <div className="p-3 bg-ivory-100/50 border border-ivory-200/40 rounded-xl mb-6">
                <p className="text-[10px] text-ivory-400 uppercase tracking-widest font-heading font-bold mb-1">Target Outcome</p>
                <p className="text-xs text-primary font-medium">{plan.goal}</p>
              </div>
            </div>

            <div className="flex justify-between items-center text-xs text-ivory-500 border-t border-ivory-100 pt-4">
              <div>
                <p>Started: <span className="font-semibold text-primary">{plan.started}</span></p>
                <p className="mt-0.5">Review: <span className="font-semibold text-gold-600">{plan.nextReview}</span></p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-primary">{plan.owner}</p>
                <p className="text-[10px] text-ivory-400">Owner Physician</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
