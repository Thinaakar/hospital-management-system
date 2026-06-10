'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Search, Plus, CreditCard } from 'lucide-react';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { cn } from '@/lib/utils';

interface ConsultationBill {
  invoiceId: string;
  patient: string;
  mrn: string;
  doctor: string;
  consultationFee: number;
  roomCharges: number;
  totalAmount: number;
  status: 'Paid' | 'Unpaid' | 'Claim Pending';
}

const mockConsultationBills: ConsultationBill[] = [
  { invoiceId: 'INV-3001', patient: 'Eleanor Whitfield', mrn: 'MRN-10045', doctor: 'Dr. James Mitchell', consultationFee: 150.00, roomCharges: 120.00, totalAmount: 270.00, status: 'Paid' },
  { invoiceId: 'INV-3002', patient: 'Marcus Chen', mrn: 'MRN-10046', doctor: 'Dr. Sarah Palmer', consultationFee: 200.00, roomCharges: 0.00, totalAmount: 200.00, status: 'Claim Pending' },
  { invoiceId: 'INV-3003', patient: 'Viktor Kozlov', mrn: 'MRN-10052', doctor: 'Dr. Aiden Foster', consultationFee: 180.00, roomCharges: 350.00, totalAmount: 530.00, status: 'Unpaid' }
];

export default function ClinicBillingPage() {
  const [search, setSearch] = useState('');

  const filtered = mockConsultationBills.filter(b => b.patient.toLowerCase().includes(search.toLowerCase()) || b.invoiceId.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Clinic Consultation Billing</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Room allocation fees, physician consultation charges, and local invoicing logs</p>
        </div>
        <ModuleCreateButton preset="invoice">
          <Plus size={16} /> Generate Invoice
        </ModuleCreateButton>
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text" placeholder="Search invoices by patient name or ID..."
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
              <th>Invoice ID</th>
              <th>Patient</th>
              <th>Doctor Assigned</th>
              <th>Consult Fee</th>
              <th>Room Charges</th>
              <th>Total Bill</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((bill) => (
              <tr key={bill.invoiceId}>
                <td><span className="font-mono text-xs font-semibold text-primary">{bill.invoiceId}</span></td>
                <td>
                  <div>
                    <p className="text-sm font-heading font-semibold text-primary">{bill.patient}</p>
                    <p className="text-[10px] text-ivory-500 font-mono">{bill.mrn}</p>
                  </div>
                </td>
                <td className="text-sm text-primary font-heading font-semibold">{bill.doctor}</td>
                <td className="text-sm text-ivory-500 font-heading">${bill.consultationFee.toFixed(2)}</td>
                <td className="text-sm text-ivory-500 font-heading">${bill.roomCharges.toFixed(2)}</td>
                <td className="text-sm text-primary font-heading font-bold">${bill.totalAmount.toFixed(2)}</td>
                <td>
                  <span className={cn('badge text-[10px] font-heading font-semibold uppercase tracking-wider',
                    bill.status === 'Paid' ? 'badge-success' :
                    bill.status === 'Unpaid' ? 'badge-error' : 'badge-gold'
                  )}>{bill.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
