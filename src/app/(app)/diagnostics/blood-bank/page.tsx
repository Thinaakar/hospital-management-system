'use client';

import { motion } from 'framer-motion';
import { Droplets, Plus } from 'lucide-react';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { cn } from '@/lib/utils';

const bloodGroups = [
  { group: 'A+', units: 45, status: 'Sufficient' }, { group: 'A-', units: 12, status: 'Low' },
  { group: 'B+', units: 38, status: 'Sufficient' }, { group: 'B-', units: 8, status: 'Critical' },
  { group: 'AB+', units: 22, status: 'Sufficient' }, { group: 'AB-', units: 5, status: 'Critical' },
  { group: 'O+', units: 56, status: 'Sufficient' }, { group: 'O-', units: 15, status: 'Low' },
];

const statusColor: Record<string, { bg: string; text: string; bar: string }> = {
  Sufficient: { bg: 'bg-success-50', text: 'text-success-600', bar: 'bg-success' },
  Low: { bg: 'bg-warning-50', text: 'text-warning-600', bar: 'bg-warning' },
  Critical: { bg: 'bg-error-50', text: 'text-error-600', bar: 'bg-error' },
};

export default function BloodBankPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Blood Bank Inventory</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Cross-matching checks, blood bags storage, and requests ledger</p>
        </div>
        <ModuleCreateButton preset="bloodUnit">
          <Plus size={16} /> Register Unit
        </ModuleCreateButton>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[{ l: 'Total Units', v: '201' }, { l: 'Donations Today', v: '8' }, { l: 'Requests Pending', v: '3' }, { l: 'Expired (This Month)', v: '2' }].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.06 }} className="glass-card p-5 text-center">
            <p className="text-2xl font-display font-bold text-primary">{s.v}</p>
            <p className="text-xs text-ivory-500 font-heading mt-1">{s.l}</p>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h3 className="section-heading mb-4">Inventory by Blood Group</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {bloodGroups.map((bg, i) => {
            const style = statusColor[bg.status];
            const maxUnits = 60;
            const pct = Math.round((bg.units / maxUnits) * 100);
            return (
              <motion.div key={bg.group} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 + i * 0.04 }}
                className="glass-card-hover p-5 text-center">
                <div className="w-14 h-14 rounded-2xl bg-error-50 flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl font-display font-bold text-error">{bg.group}</span>
                </div>
                <p className="text-2xl font-display font-bold text-primary">{bg.units}</p>
                <p className="text-[10px] text-ivory-500 font-heading mb-2">units available</p>
                <div className="w-full h-1.5 rounded-full bg-ivory-200/60 overflow-hidden mb-2">
                  <div className={cn('h-full rounded-full', style.bar)} style={{ width: `${pct}%` }} />
                </div>
                <span className={cn('text-[10px] font-heading font-semibold px-2 py-0.5 rounded-full', style.bg, style.text)}>{bg.status}</span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
