'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  UserPlus,
  CalendarDays,
  ClipboardList,
  Stethoscope,
  Pill,
  CreditCard,
  BarChart3,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const steps = [
  { icon: UserPlus, label: 'Registration', href: '/patients' },
  { icon: CalendarDays, label: 'Booking', href: '/appointments/booking' },
  { icon: ClipboardList, label: 'Queue', href: '/appointments/queue' },
  { icon: Stethoscope, label: 'Encounter', href: '/clinical/encounter' },
  { icon: Pill, label: 'Prescription', href: '/clinical/prescriptions' },
  { icon: Pill, label: 'Pharmacy', href: '/pharmacy/sales' },
  { icon: CreditCard, label: 'Billing', href: '/billing/invoices' },
  { icon: BarChart3, label: 'Reports', href: '/dashboard' },
];

export function WorkflowBanner({ compact = false }: { compact?: boolean }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4">
      {!compact && (
        <p className="text-xs font-heading font-semibold text-brand-700 mb-3">Patient care workflow — click a step</p>
      )}
      <div className="flex flex-wrap items-center gap-1.5">
        {steps.map((step, i) => (
          <div key={step.label} className="flex items-center gap-1.5">
            <Link
              href={step.href}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-brand-50/80 border border-brand-100 hover:bg-brand-100/80 hover:border-brand-200 transition-colors"
            >
              <step.icon size={14} className="text-brand-600 shrink-0" />
              <span className={cn('font-heading font-medium text-primary', compact ? 'text-[10px]' : 'text-xs')}>
                {step.label}
              </span>
            </Link>
            {i < steps.length - 1 && <ArrowRight size={12} className="text-ivory-300 hidden sm:block" />}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
