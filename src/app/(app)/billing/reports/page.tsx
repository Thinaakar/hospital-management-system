'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Clock, CreditCard, DollarSign, FileText, TrendingUp } from 'lucide-react';
import { ExportButton } from '@/components/ui/action-buttons';
import { ClientOnly } from '@/components/ui/client-only';
import {
  getAllInvoices,
  getAllPayments,
  getInvoiceDisplayStatus,
  getInvoicePaidAmount,
} from '@/lib/data/hms-data';
import {
  getReportPeriodRange,
  isDateInRange,
  type ReportPeriod,
} from '@/lib/reports/period-range';
import type { Invoice, PaymentRecord } from '@/lib/types';
import { cn, formatCurrency, formatDate } from '@/lib/utils';

const PERIOD_OPTIONS: { value: ReportPeriod; label: string }[] = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
];

const invoiceStatusStyles: Record<string, string> = {
  Paid: 'badge-success',
  Pending: 'badge-gold',
  Overdue: 'badge-error',
  'Partially Paid': 'badge-warning',
  Cancelled: 'bg-ivory-100 text-ivory-500 badge',
};

function StatCard({
  label,
  value,
  icon,
  color,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="kpi-card">
      <div className={cn('w-11 h-11 rounded-2xl flex items-center justify-center mb-3', color)}>{icon}</div>
      <p className="text-xs font-heading font-medium text-ivory-500 mb-1">{label}</p>
      <p className="text-2xl font-display font-bold text-primary">{value}</p>
    </div>
  );
}

function computePeriodStats(invoices: Invoice[], payments: PaymentRecord[]) {
  const totalInvoiced = invoices.reduce((sum, i) => sum + i.total, 0);
  const paymentTotal = payments.reduce((sum, p) => sum + p.amount, 0);
  const outstanding = invoices.reduce((sum, i) => {
    const paid = getInvoicePaidAmount(i.id);
    return sum + Math.max(0, i.total - paid);
  }, 0);
  const paidCount = invoices.filter((i) => getInvoiceDisplayStatus(i) === 'Paid').length;
  const openCount = invoices.filter((i) => {
    const status = getInvoiceDisplayStatus(i);
    return status === 'Pending' || status === 'Partially Paid';
  }).length;

  return { totalInvoiced, paymentTotal, outstanding, paidCount, openCount };
}

export default function BillingReportsPage() {
  const [allInvoices, setAllInvoices] = useState<Invoice[]>([]);
  const [allPayments, setAllPayments] = useState<PaymentRecord[]>([]);
  const [period, setPeriod] = useState<ReportPeriod>('daily');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setAllInvoices(getAllInvoices());
    setAllPayments(getAllPayments());
    setMounted(true);
  }, []);

  const range = useMemo(() => getReportPeriodRange(period), [period]);

  const invoices = useMemo(
    () => allInvoices.filter((inv) => isDateInRange(inv.date, range)),
    [allInvoices, range],
  );

  const payments = useMemo(
    () => allPayments.filter((p) => isDateInRange(p.date, range)),
    [allPayments, range],
  );

  const stats = useMemo(() => computePeriodStats(invoices, payments), [invoices, payments]);

  const invoiceExportRows = invoices.map((inv) => [
    inv.id,
    inv.patientName,
    formatDate(inv.date),
    formatCurrency(inv.total),
    formatCurrency(getInvoicePaidAmount(inv.id)),
    getInvoiceDisplayStatus(inv),
  ]);

  const paymentExportRows = payments.map((p) => [
    p.id,
    p.patientName,
    p.invoiceId ?? '—',
    formatCurrency(p.amount),
    p.method,
    formatDate(p.date),
    p.status,
  ]);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Reports</h1>
            <p className="text-sm text-ivory-500 font-heading mt-1">
              Billing summary, invoice register, and payment register
            </p>
          </div>
          <nav className="flex gap-1 p-1 rounded-xl bg-ivory-50/80 border border-ivory-200/60 w-fit shrink-0">
            {PERIOD_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setPeriod(option.value)}
                className={cn(
                  'px-4 py-2 rounded-lg text-xs font-heading font-semibold whitespace-nowrap transition-all',
                  period === option.value
                    ? 'bg-white text-brand-700 shadow-sm border border-brand-100'
                    : 'text-ivory-500 hover:text-primary hover:bg-white/60',
                )}
              >
                {option.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50/80 border border-brand-100 text-xs font-heading text-brand-700">
          <CalendarDays size={14} />
          <span>{range.label}</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          label="Total Invoiced"
          value={mounted ? formatCurrency(stats.totalInvoiced) : '—'}
          icon={<DollarSign size={20} className="text-gold" />}
          color="bg-gold/10"
        />
        <StatCard
          label="Collected"
          value={mounted ? formatCurrency(stats.paymentTotal) : '—'}
          icon={<TrendingUp size={20} className="text-success" />}
          color="bg-success-50"
        />
        <StatCard
          label="Outstanding"
          value={mounted ? formatCurrency(stats.outstanding) : '—'}
          icon={<Clock size={20} className="text-warning" />}
          color="bg-warning-50"
        />
        <StatCard
          label="Open Invoices"
          value={mounted ? String(stats.openCount) : '—'}
          icon={<FileText size={20} className="text-blue-500" />}
          color="bg-blue-50"
        />
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
        <div className="px-6 py-5 border-b border-ivory-200/40 flex items-center justify-between">
          <div>
            <h3 className="section-heading">Invoice Register</h3>
            <p className="text-xs text-ivory-500 font-heading mt-1">
              {mounted ? `${invoices.length} invoices · ${stats.paidCount} fully paid` : 'Loading…'}
            </p>
          </div>
          <ExportButton
            filename={`billing-invoices-${period}.csv`}
            headers={['Invoice', 'Patient', 'Date', 'Total', 'Paid', 'Status']}
            rows={invoiceExportRows}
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
                {invoices.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-sm text-ivory-400">
                      No invoices in this period
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </ClientOnly>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
        <div className="px-6 py-5 border-b border-ivory-200/40 flex items-center justify-between">
          <div>
            <h3 className="section-heading">Payment Register</h3>
            <p className="text-xs text-ivory-500 font-heading mt-1">
              {mounted ? `${payments.length} transactions` : 'Loading…'}
            </p>
          </div>
          <ExportButton
            filename={`billing-payments-${period}.csv`}
            headers={['Transaction', 'Patient', 'Invoice', 'Amount', 'Method', 'Date', 'Status']}
            rows={paymentExportRows}
            className="text-xs flex items-center gap-1"
          >
            <CreditCard size={14} /> Export CSV
          </ExportButton>
        </div>
        <ClientOnly fallback={<div className="p-8 text-center text-sm text-ivory-400">Loading…</div>}>
          <div className="overflow-x-auto">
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
                {payments.map((item) => (
                  <tr key={item.id}>
                    <td className="font-mono text-xs font-semibold text-primary">{item.id}</td>
                    <td className="text-sm font-heading font-semibold text-primary">{item.patientName}</td>
                    <td className="text-sm font-mono text-ivory-500">{item.invoiceId ?? '—'}</td>
                    <td className="text-sm font-heading font-bold text-primary">{formatCurrency(item.amount)}</td>
                    <td className="text-sm text-ivory-500">{item.method}</td>
                    <td className="text-sm text-ivory-500">{formatDate(item.date)}</td>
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
                {payments.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center py-8 text-sm text-ivory-400">
                      No payments in this period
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
