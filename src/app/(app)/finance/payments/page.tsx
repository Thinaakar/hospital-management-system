'use client';

import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Search, Plus } from 'lucide-react';
import { BillingFlowBanner } from '@/components/billing/billing-flow-banner';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { ClientOnly } from '@/components/ui/client-only';
import { getAllPayments } from '@/lib/data/hms-data';
import type { PaymentRecord } from '@/lib/types';
import { cn, formatCurrency, formatDate } from '@/lib/utils';

export default function PaymentsPage() {
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [search, setSearch] = useState('');
  const [mounted, setMounted] = useState(false);

  const refresh = useCallback(() => {
    setPayments(getAllPayments());
  }, []);

  useEffect(() => {
    refresh();
    setMounted(true);
  }, [refresh]);

  const filtered = payments.filter(
    (p) =>
      p.patientName.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase()) ||
      (p.invoiceId?.toLowerCase().includes(search.toLowerCase()) ?? false),
  );

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Payments</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">
            Record money received against invoices — links update invoice status automatically
          </p>
        </div>
        <ModuleCreateButton preset="payment" onSaved={refresh}>
          <Plus size={16} /> Record Payment
        </ModuleCreateButton>
      </motion.div>

      <BillingFlowBanner />

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text"
            placeholder="Search by patient, invoice, or transaction ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-premium pl-10"
          />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
        <ClientOnly fallback={<div className="p-8 text-center text-sm text-ivory-400">Loading payments…</div>}>
          <table className="table-premium">
            <thead>
              <tr>
                <th>Transaction</th>
                <th>Patient</th>
                <th>Invoice</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {mounted &&
                filtered.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <span className="font-mono text-xs font-semibold text-primary">{item.id}</span>
                    </td>
                    <td className="text-sm font-heading font-semibold text-primary">{item.patientName}</td>
                    <td className="text-sm font-mono text-ivory-500">{item.invoiceId ?? '—'}</td>
                    <td className="text-sm font-heading font-bold text-primary">{formatCurrency(item.amount)}</td>
                    <td className="text-sm text-ivory-500 font-heading">
                      <div className="flex items-center gap-1.5">
                        <CreditCard size={14} className="text-ivory-400" />
                        {item.method}
                      </div>
                    </td>
                    <td className="text-sm text-ivory-500 font-heading">{formatDate(item.date)}</td>
                    <td>
                      <span
                        className={cn(
                          'badge text-[10px] font-heading font-semibold uppercase tracking-wider',
                          item.status === 'Reconciled' ? 'badge-success' : 'badge-gold',
                        )}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              {mounted && filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-sm text-ivory-400">
                    No payments found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </ClientOnly>
      </motion.div>
    </div>
  );
}
