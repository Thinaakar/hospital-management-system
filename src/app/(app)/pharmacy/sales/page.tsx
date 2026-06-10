'use client';

import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Receipt, Search, Plus, TrendingUp } from 'lucide-react';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { ClientOnly } from '@/components/ui/client-only';
import { getAllPharmacySales, getBillingStats } from '@/lib/data/hms-data';
import type { PharmacySale } from '@/lib/types';
import { cn, formatCurrency, formatDate } from '@/lib/utils';

const statusStyle: Record<string, string> = {
  Completed: 'badge-success',
  Pending: 'badge-warning',
  Refunded: 'badge-error',
};

export default function PharmacySalesPage() {
  const [sales, setSales] = useState<PharmacySale[]>([]);
  const [todayTotal, setTodayTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [mounted, setMounted] = useState(false);

  const refresh = useCallback(() => {
    setSales(getAllPharmacySales());
    setTodayTotal(getBillingStats().pharmacyToday);
  }, []);

  useEffect(() => {
    refresh();
    setMounted(true);
  }, [refresh]);

  const filtered = sales.filter(
    (s) =>
      s.customer.toLowerCase().includes(search.toLowerCase()) ||
      s.items.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Pharmacy Sales</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">
            Point-of-sale for medicines — separate from hospital billing invoices
          </p>
        </div>
        <ModuleCreateButton preset="pharmacySale" onSaved={refresh}>
          <Plus size={16} /> New Sale
        </ModuleCreateButton>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
            <Receipt size={20} />
          </div>
          <div>
            <p className="text-lg font-display font-bold text-primary">
              {mounted ? formatCurrency(todayTotal) : '—'}
            </p>
            <p className="text-xs text-ivory-500 font-heading">Today&apos;s sales</p>
          </div>
        </div>
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-success-50 flex items-center justify-center text-success">
            <TrendingUp size={20} />
          </div>
          <div>
            <p className="text-lg font-display font-bold text-primary">{mounted ? sales.length : '—'}</p>
            <p className="text-xs text-ivory-500 font-heading">Total transactions</p>
          </div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text"
            placeholder="Search sales..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-premium pl-10"
          />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
        <ClientOnly fallback={<div className="p-8 text-center text-sm text-ivory-400">Loading sales…</div>}>
          <table className="table-premium">
            <thead>
              <tr>
                <th>Sale ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Payment</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {mounted &&
                filtered.map((sale) => (
                  <tr key={sale.id}>
                    <td className="font-mono text-xs text-ivory-500">{sale.id}</td>
                    <td className="text-sm font-heading font-semibold text-primary">{sale.customer}</td>
                    <td className="text-sm text-ivory-500 max-w-xs truncate">{sale.items}</td>
                    <td className="text-sm font-heading font-bold text-primary">{formatCurrency(sale.amount)}</td>
                    <td className="text-sm text-ivory-500">{formatDate(sale.date)}</td>
                    <td className="text-sm text-ivory-500">{sale.payment}</td>
                    <td>
                      <span className={cn(statusStyle[sale.status])}>{sale.status}</span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </ClientOnly>
      </motion.div>
    </div>
  );
}
