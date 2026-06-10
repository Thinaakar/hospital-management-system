'use client';

import { motion } from 'framer-motion';
import { ShoppingCart, Clock, CheckCircle2, XCircle, Search, Plus } from 'lucide-react';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { cn, formatCurrency, formatDate } from '@/lib/utils';

const orders = [
  { id: 'PO-9081', vendor: 'Global Medical Corp', items: 'MRI Helium Refill, CT Tube Spare', cost: 14500, date: 'Jun 8, 2026', status: 'Pending Approval' },
  { id: 'PO-9082', vendor: 'PharmaLink Distributing', items: 'Insulin Glargine, Saline Bags 1L', cost: 3200, date: 'Jun 7, 2026', status: 'Approved' },
  { id: 'PO-9083', vendor: 'Apex Steriles', items: 'Surgical Gowns, Nitrile Gloves (L)', cost: 1850, date: 'Jun 6, 2026', status: 'Delivered' },
  { id: 'PO-9084', vendor: 'MedTech Systems', items: 'Ventilator Hose Kits, Filters', cost: 4120, date: 'Jun 5, 2026', status: 'Rejected' },
  { id: 'PO-9085', vendor: 'Global Medical Corp', items: 'Syringes 5ml, Cotton Roll', cost: 890, date: 'Jun 8, 2026', status: 'Pending Approval' },
];

const statusColor: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
  'Pending Approval': { bg: 'bg-warning-50', text: 'text-warning-600', icon: <Clock size={12} /> },
  Approved: { bg: 'bg-blue-50', text: 'text-blue-600', icon: <CheckCircle2 size={12} /> },
  Delivered: { bg: 'bg-success-50', text: 'text-success-600', icon: <CheckCircle2 size={12} /> },
  Rejected: { bg: 'bg-error-50', text: 'text-error-600', icon: <XCircle size={12} /> },
};

export default function ProcurementPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Procurement</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Purchase orders, vendor relations, and supplies procurement</p>
        </div>
        <ModuleCreateButton preset="procurementRequest">
          <Plus size={16} /> Submit Request
        </ModuleCreateButton>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[{ l: 'Total POs (Month)', v: '42' }, { l: 'Pending Value', v: '$15,390', c: 'text-warning' }, { l: 'Approved Value', v: '$89,450', c: 'text-success' }, { l: 'Active Vendors', v: '18' }].map((s, i) => (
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
            <input type="text" placeholder="Search POs or vendors..." className="input-premium pl-9 py-1.5 text-xs" />
          </div>
        </div>
        <table className="table-premium">
          <thead><tr><th>PO Number</th><th>Vendor</th><th>Items Description</th><th>Est Cost</th><th>Order Date</th><th>Status</th></tr></thead>
          <tbody>
            {orders.map((po) => {
              const style = statusColor[po.status] || statusColor['Pending Approval'];
              return (
                <tr key={po.id} className="cursor-pointer">
                  <td><span className="font-mono text-xs font-semibold text-primary">{po.id}</span></td>
                  <td className="text-sm font-heading font-semibold text-primary">{po.vendor}</td>
                  <td className="text-sm text-ivory-500 truncate max-w-[200px]">{po.items}</td>
                  <td className="text-sm font-heading font-bold text-primary">{formatCurrency(po.cost)}</td>
                  <td className="text-sm text-ivory-500">{po.date}</td>
                  <td>
                    <span className={cn('flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-heading font-semibold w-fit', style.bg, style.text)}>
                      {style.icon}
                      {po.status}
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
