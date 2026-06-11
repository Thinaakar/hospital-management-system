'use client';

import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Plus, Search } from 'lucide-react';
import { BillingFlowBanner } from '@/components/billing/billing-flow-banner';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { ExportButton } from '@/components/ui/action-buttons';
import { ClientOnly } from '@/components/ui/client-only';
import {
  getAllInvoices,
  getInvoiceDisplayStatus,
  getInvoicePaidAmount,
} from '@/lib/data/hms-data';
import type { Invoice } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';

const invoiceStatusStyles: Record<string, string> = {
  Paid: 'badge-success',
  Pending: 'badge-gold',
  Overdue: 'badge-error',
  'Partially Paid': 'badge-warning',
  Cancelled: 'bg-ivory-100 text-ivory-500 badge',
};

export default function FinancePage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [search, setSearch] = useState('');

  const refresh = useCallback(() => {
    setInvoices(getAllInvoices());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const filtered = invoices.filter(
    (inv) =>
      inv.patientName.toLowerCase().includes(search.toLowerCase()) ||
      inv.id.toLowerCase().includes(search.toLowerCase()),
  );

  const exportRows = filtered.map((inv) => [
    inv.id,
    inv.patientName,
    formatDate(inv.date),
    formatCurrency(inv.total),
    getInvoiceDisplayStatus(inv),
    inv.items[0]?.category ?? '—',
  ]);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Invoices</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">
            Create bills after patient visits — then record payment on the Payments page
          </p>
        </div>
        <ModuleCreateButton preset="invoice" onSaved={refresh}>
          <Plus size={16} /> Generate Invoice
        </ModuleCreateButton>
      </motion.div>

      <BillingFlowBanner />

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text"
            placeholder="Search by patient or invoice ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-premium pl-10"
          />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
        <div className="px-6 py-5 border-b border-ivory-200/40 flex items-center justify-between">
          <div>
            <h3 className="section-heading">All Invoices</h3>
            <p className="text-xs text-ivory-500 font-heading mt-1">Generated from consultations and hospital services</p>
          </div>
          <ExportButton
            filename="invoices-export.csv"
            headers={['Invoice', 'Patient', 'Date', 'Amount', 'Status', 'Source']}
            rows={exportRows}
            className="text-xs flex items-center gap-1"
          >
            <FileText size={14} /> Export
          </ExportButton>
        </div>
        <ClientOnly
          fallback={
            <div className="p-8 text-center text-sm text-ivory-400">Loading invoices…</div>
          }
        >
          <div className="overflow-x-auto">
            <table className="table-premium">
              <thead>
                <tr>
                  <th>Invoice</th>
                  <th>Patient</th>
                  <th>Date</th>
                  <th>Services</th>
                  <th>Amount</th>
                  <th>Paid</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((inv) => {
                  const status = getInvoiceDisplayStatus(inv);
                  const paid = getInvoicePaidAmount(inv.id);
                  return (
                    <tr key={inv.id}>
                      <td>
                        <span className="font-mono text-xs font-semibold text-primary">{inv.id}</span>
                      </td>
                      <td className="text-sm font-medium">{inv.patientName}</td>
                      <td className="text-sm text-ivory-500">{formatDate(inv.date)}</td>
                      <td className="text-sm text-ivory-500 max-w-xs truncate">
                        {inv.items.map((i) => i.description).join(', ')}
                      </td>
                      <td className="text-sm font-heading font-bold text-primary">{formatCurrency(inv.total)}</td>
                      <td className="text-sm text-ivory-500">{formatCurrency(paid)}</td>
                      <td>
                        <span className={invoiceStatusStyles[status] ?? 'badge-gold'}>{status}</span>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center py-8 text-sm text-ivory-400">
                      No invoices found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </ClientOnly>
      </motion.div>
    </div>
  );
}
