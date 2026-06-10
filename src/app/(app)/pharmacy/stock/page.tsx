'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Search, Plus, Calendar, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ModuleCreateButton } from '@/components/ui/module-create-button';

interface BatchStock {
  batchNum: string;
  medication: string;
  quantity: number;
  expiryDate: string;
  supplier: string;
  status: 'Fresh' | 'Near Expiry' | 'Expired';
}

const mockBatches: BatchStock[] = [
  { batchNum: 'BAT-1029', medication: 'Amoxicillin 500mg', quantity: 1500, expiryDate: 'Dec 2028', supplier: 'Pfizer Bio', status: 'Fresh' },
  { batchNum: 'BAT-1030', medication: 'Metformin 850mg', quantity: 320, expiryDate: 'Aug 2026', supplier: 'Novartis Ltd', status: 'Near Expiry' },
  { batchNum: 'BAT-1031', medication: 'Morphine Vials 10mg', quantity: 85, expiryDate: 'Jul 2026', supplier: 'Roche Inc', status: 'Near Expiry' }
];

export default function StockManagementPage() {
  const [search, setSearch] = useState('');

  const filtered = mockBatches.filter(b => b.medication.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Stock & Expiry Management</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Medication batches, expiration alerts, and stock reconciliation logs</p>
        </div>
        <ModuleCreateButton preset="stockAdjustment">
          <Plus size={16} /> Record Batch Adjustment
        </ModuleCreateButton>
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text" placeholder="Search batches by medication name..."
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
              <th>Batch Lot</th>
              <th>Medication</th>
              <th>Quantity</th>
              <th>Expiry Date</th>
              <th>Supplier</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((batch) => (
              <tr key={batch.batchNum}>
                <td><span className="font-mono text-xs font-semibold text-primary">{batch.batchNum}</span></td>
                <td className="text-sm font-heading font-semibold text-primary">{batch.medication}</td>
                <td className="text-sm text-primary font-bold">{batch.quantity.toLocaleString()}</td>
                <td className="text-sm text-ivory-500 font-heading">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-ivory-400" />
                    {batch.expiryDate}
                  </div>
                </td>
                <td className="text-sm text-ivory-500">{batch.supplier}</td>
                <td>
                  <span className={cn('badge text-[10px] font-heading font-bold uppercase tracking-wider',
                    batch.status === 'Fresh' ? 'badge-success' : 'badge-warning'
                  )}>{batch.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
