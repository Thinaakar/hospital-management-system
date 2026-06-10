'use client';

import { motion } from 'framer-motion';
import { Search, Plus } from 'lucide-react';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { cn, formatCurrency } from '@/lib/utils';

const assets = [
  { id: 'AST-7801', name: 'MRI Scanner 3T', dept: 'Radiology', purchaseDate: 'Jan 12, 2024', cost: 1200000, value: 950000, status: 'In Service', nextService: 'Jul 15, 2026' },
  { id: 'AST-7802', name: 'CT Scanner 128-Slice', dept: 'Radiology', purchaseDate: 'Mar 18, 2025', cost: 680000, value: 610000, status: 'In Service', nextService: 'Aug 10, 2026' },
  { id: 'AST-7803', name: 'Ventilator V500', dept: 'ICU', purchaseDate: 'Nov 05, 2024', cost: 45000, value: 38000, status: 'Needs Service', nextService: 'Jun 20, 2026' },
  { id: 'AST-7804', name: 'Anaesthesia Machine', dept: 'Operation Theatre', purchaseDate: 'Jul 22, 2023', cost: 85000, value: 65000, status: 'In Service', nextService: 'Sep 05, 2026' },
  { id: 'AST-7805', name: 'Emergency Generator', dept: 'Operations', purchaseDate: 'Sep 10, 2022', cost: 150000, value: 110000, status: 'Maintenance', nextService: 'Jun 12, 2026' },
];

const statusColor: Record<string, { bg: string; text: string; dot: string }> = {
  'In Service': { bg: 'bg-success-50', text: 'text-success-600', dot: 'bg-success' },
  'Needs Service': { bg: 'bg-warning-50', text: 'text-warning-600', dot: 'bg-warning' },
  Maintenance: { bg: 'bg-error-50', text: 'text-error-600', dot: 'bg-error' },
};

export default function AssetsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Hospital Assets</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Capital asset tracking, medical equipment lifecycle, and depreciation ledger</p>
        </div>
        <ModuleCreateButton preset="asset">
          <Plus size={16} /> Register Asset
        </ModuleCreateButton>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[{ l: 'Total Capital Assets', v: '184' }, { l: 'Book Value', v: '$4.82M', c: 'text-gold' }, { l: 'Maintenance (Month)', v: '12', c: 'text-warning' }, { l: 'Active Depr Rate', v: '8.5%' }].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.06 }} className="glass-card p-4 text-center">
            <p className={cn('text-2xl font-display font-bold', s.c || 'text-primary')}>{s.v}</p>
            <p className="text-[10px] text-ivory-500 font-heading mt-1">{s.l}</p>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="glass-card overflow-hidden">
        <div className="px-6 py-4 border-b border-ivory-200/40 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-72">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ivory-400" />
            <input type="text" placeholder="Search assets..." className="input-premium pl-9 py-1.5 text-xs" />
          </div>
        </div>
        <table className="table-premium">
          <thead><tr><th>Asset ID</th><th>Asset Name</th><th>Department</th><th>Purchase Cost</th><th>Current Book Value</th><th>Next Service</th><th>Status</th></tr></thead>
          <tbody>
            {assets.map((asset) => {
              const style = statusColor[asset.status] || statusColor['In Service'];
              return (
                <tr key={asset.id}>
                  <td><span className="font-mono text-xs font-semibold text-primary">{asset.id}</span></td>
                  <td className="text-sm font-heading font-semibold text-primary">{asset.name}</td>
                  <td className="text-sm text-ivory-500">{asset.dept}</td>
                  <td className="text-sm font-heading font-bold text-primary">{formatCurrency(asset.cost)}</td>
                  <td className="text-sm font-heading font-bold text-gold-600">{formatCurrency(asset.value)}</td>
                  <td className="text-sm text-ivory-500">{asset.nextService}</td>
                  <td>
                    <span className={cn('flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-heading font-semibold w-fit', style.bg, style.text)}>
                      <span className={cn('w-1.5 h-1.5 rounded-full', style.dot)} />
                      {asset.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
