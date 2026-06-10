'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  UserPlus,
  CalendarDays,
  Stethoscope,
  FileText,
  CreditCard,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const actions = [
  {
    label: 'Register Patient',
    description: 'Add new patient',
    href: '/patients',
    icon: <UserPlus size={18} />,
    color: 'bg-brand-50 text-brand-600',
  },
  {
    label: 'Book Appointment',
    description: 'Schedule a visit',
    href: '/appointments/booking',
    icon: <CalendarDays size={18} />,
    color: 'bg-accent-50 text-accent-600',
  },
  {
    label: 'Open Queue',
    description: 'Check in & start visit',
    href: '/appointments/queue',
    icon: <CalendarDays size={18} />,
    color: 'bg-brand-50 text-brand-600',
  },
  {
    label: 'Clinical Encounter',
    description: 'Consultation & lab orders',
    href: '/clinical/encounter',
    icon: <Stethoscope size={18} />,
    color: 'bg-brand-50 text-brand-700',
  },
  {
    label: 'Generate Invoice',
    description: 'Patient billing',
    href: '/billing/invoices',
    icon: <FileText size={18} />,
    color: 'bg-success-50 text-success-600',
  },
  {
    label: 'Record Payment',
    description: 'Payment history',
    href: '/billing/payments',
    icon: <CreditCard size={18} />,
    color: 'bg-brand-50 text-brand-600',
  },
];

export default function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.4 }}
      className="glass-card p-6 h-full"
    >
      <div className="mb-4">
        <h3 className="section-heading text-base">Quick Actions</h3>
        <p className="text-xs text-ivory-500 font-heading mt-1">Common workflow steps</p>
      </div>

      <div className="space-y-2">
        {actions.map((action) => (
          <Link
            key={action.label}
            href={action.href}
            className={cn(
              'flex items-center gap-3 p-3 rounded-xl border border-ivory-200/60',
              'hover:border-brand-200 hover:bg-brand-50/30 transition-all group',
            )}
          >
            <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center shrink-0', action.color)}>
              {action.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-heading font-semibold text-primary group-hover:text-brand-700 transition-colors">
                {action.label}
              </p>
              <p className="text-[11px] text-ivory-500">{action.description}</p>
            </div>
            <ArrowRight size={14} className="text-ivory-400 group-hover:text-brand-600 shrink-0" />
          </Link>
        ))}
      </div>
    </motion.div>
  );
}
