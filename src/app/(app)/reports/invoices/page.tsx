'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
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

export default function InvoiceReportsPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setInvoices(getAllInvoices());
    setMounted(true);
  }, []);

  const exportRows = invoices.map((inv) => [
    inv.id,
    inv.patientName,
    formatDate(inv.date),
    formatCurrency(inv.total),
    formatCurrency(getInvoicePaidAmount(inv.id)),
    getInvoiceDisplayStatus(inv),
  ]);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Invoice Reports</h1>
        <p className="text-sm text-ivory-500 font-heading mt-1">
          Read-only view of all hospital invoices — create new invoices under Billing
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
        <div className="px-6 py-5 border-b border-ivory-200/40 flex items-center justify-between">
          <div>
            <h3 className="section-heading">Invoice Register</h3>
            <p className="text-xs text-ivory-500 font-heading mt-1">
              {mounted ? `${invoices.length} invoices on record` : 'Loading…'}
            </p>
          </div>
          <ExportButton
            filename="invoice-register.csv"
            headers={['Invoice', 'Patient', 'Date', 'Total', 'Paid', 'Status']}
            rows={exportRows}
            className="text-xs flex items-center gap-1"
          >
            <FileText size={14} /> Export CSV
          </ExportButton>
        </div>
        <ClientOnly fallback={<div className="p-8 text-center text-sm text-ivory-400">Loading…</div>}>
          <div className="overflow-x-auto">
            <table className="table-premium">
              <thead>
                <tr>
                  <th>Invoice</th>
                  <th>Patient</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Paid</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => {
                  const status = getInvoiceDisplayStatus(inv);
                  return (
                    <tr key={inv.id}>
                      <td className="font-mono text-xs font-semibold text-primary">{inv.id}</td>
                      <td className="text-sm font-medium">{inv.patientName}</td>
                      <td className="text-sm text-ivory-500">{formatDate(inv.date)}</td>
                      <td className="text-sm font-heading font-bold text-primary">{formatCurrency(inv.total)}</td>
                      <td className="text-sm text-ivory-500">{formatCurrency(getInvoicePaidAmount(inv.id))}</td>
                      <td>
                        <span className={invoiceStatusStyles[status] ?? 'badge-gold'}>{status}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </ClientOnly>
      </motion.div>
    </div>
  );
}
