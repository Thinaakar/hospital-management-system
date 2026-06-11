'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Receipt, Search, Plus, TrendingUp } from 'lucide-react';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { ClientOnly } from '@/components/ui/client-only';
import { useAppActions } from '@/components/ui/app-action-provider';
import { usePermissions } from '@/hooks/use-permissions';
import { completePharmacyPaymentFromPrescription, getAllPharmacySales, getBillingStats } from '@/lib/data/hms-data';
import { getPrescriptions } from '@/lib/data/hms-records';
import {
  buildPharmacyPaymentPrefill,
  buildPrescriptionPaymentDescription,
  getPharmacyPaymentFromPrescriptionFields,
} from '@/lib/pharmacy/prescription-fulfillment';
import type { PharmacySale } from '@/lib/types';
import { cn, formatCurrency, formatDate } from '@/lib/utils';

const statusStyle: Record<string, string> = {
  Completed: 'badge-success',
  Pending: 'badge-warning',
  Refunded: 'badge-error',
};

export default function PharmacyPaymentPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { openForm, toast } = useAppActions();
  const { can } = usePermissions();
  const prefillOpened = useRef(false);

  const [payments, setPayments] = useState<PharmacySale[]>([]);
  const [todayTotal, setTodayTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [mounted, setMounted] = useState(false);

  const refresh = useCallback(() => {
    setPayments(getAllPharmacySales());
    setTodayTotal(getBillingStats().pharmacyToday);
  }, []);

  useEffect(() => {
    refresh();
    setMounted(true);
  }, [refresh]);

  useEffect(() => {
    if (!mounted || prefillOpened.current) return;

    const prescriptionId = searchParams.get('prescriptionId');
    if (!prescriptionId) return;

    if (!can('pharmacy.update')) {
      toast('You do not have permission to dispense or complete pharmacy payments', 'error');
      router.replace('/pharmacy/payment');
      return;
    }

    const rx = getPrescriptions().find((p) => p.id === prescriptionId);
    if (!rx) {
      toast('Prescription not found', 'error');
      router.replace('/pharmacy/payment');
      return;
    }

    if (rx.dispensed) {
      toast('This prescription is already dispensed', 'info');
      router.replace('/pharmacy/payment');
      return;
    }

    prefillOpened.current = true;
    const prefill = buildPharmacyPaymentPrefill(rx);

    openForm({
      title: 'Complete Pharmacy Payment',
      description: buildPrescriptionPaymentDescription(rx),
      fields: getPharmacyPaymentFromPrescriptionFields(),
      initialValues: {
        payment: prefill.payment,
        status: prefill.status,
      },
      submitLabel: 'Record Payment',
      onSubmit: (values) => {
        const sale = completePharmacyPaymentFromPrescription(prescriptionId, {
          customer: prefill.patient,
          medication: prefill.medication,
          quantity: Number(prefill.quantity),
          amount: Number(prefill.amount),
          date: prefill.date,
          payment: values.payment as 'Cash' | 'Card' | 'Insurance',
          status: values.status as 'Completed' | 'Pending' | 'Refunded',
        });

        if (sale) {
          toast(`Payment recorded — ${sale.id}`, 'success');
          refresh();
        } else {
          toast('Could not complete payment for this prescription', 'error');
        }
      },
    });

    router.replace('/pharmacy/payment');
  }, [can, mounted, openForm, refresh, router, searchParams, toast]);

  const filtered = payments.filter(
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
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Pharmacy Payment</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">
            Complete payments from prescriptions or record a walk-in payment
          </p>
        </div>
        <ModuleCreateButton preset="pharmacySale" onSaved={refresh}>
          <Plus size={16} /> New Payment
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
            <p className="text-xs text-ivory-500 font-heading">Today&apos;s payments</p>
          </div>
        </div>
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-success-50 flex items-center justify-center text-success">
            <TrendingUp size={20} />
          </div>
          <div>
            <p className="text-lg font-display font-bold text-primary">{mounted ? payments.length : '—'}</p>
            <p className="text-xs text-ivory-500 font-heading">Total transactions</p>
          </div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text"
            placeholder="Search payments..."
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
                <th>Payment ID</th>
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
                filtered.map((payment) => (
                  <tr key={payment.id}>
                    <td className="font-mono text-xs text-ivory-500">{payment.id}</td>
                    <td className="text-sm font-heading font-semibold text-primary">{payment.customer}</td>
                    <td className="text-sm text-ivory-500 max-w-xs truncate">{payment.items}</td>
                    <td className="text-sm font-heading font-bold text-primary">{formatCurrency(payment.amount)}</td>
                    <td className="text-sm text-ivory-500">{formatDate(payment.date)}</td>
                    <td className="text-sm text-ivory-500">{payment.payment}</td>
                    <td>
                      <span className={cn(statusStyle[payment.status])}>{payment.status}</span>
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
