'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Users, TrendingUp, BarChart3, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const reports = [
  {
    label: 'Patient Report',
    description: 'Registrations and visit stats',
    href: '/reports/patients',
    icon: Users,
    color: 'bg-brand-50 text-brand-600',
  },
  {
    label: 'Revenue Report',
    description: 'Billing and payment summary',
    href: '/reports/revenue',
    icon: TrendingUp,
    color: 'bg-success-50 text-success-600',
  },
  {
    label: 'Medicine Report',
    description: 'Pharmacy usage and stock',
    href: '/reports/medicines',
    icon: BarChart3,
    color: 'bg-accent-50 text-accent-600',
  },
];

export function DashboardReports() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass-card p-6"
    >
      <div className="mb-4">
        <h3 className="section-heading text-base">Reports</h3>
        <p className="text-xs text-ivory-500 font-heading mt-1">Analytics from patients, billing, and pharmacy</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {reports.map((report) => (
          <Link
            key={report.href}
            href={report.href}
            className={cn(
              'flex items-center gap-3 p-4 rounded-xl border border-ivory-200/60',
              'hover:border-brand-200 hover:bg-brand-50/30 transition-all group',
            )}
          >
            <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', report.color)}>
              <report.icon size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-heading font-semibold text-primary group-hover:text-brand-700">{report.label}</p>
              <p className="text-[11px] text-ivory-500">{report.description}</p>
            </div>
            <ArrowRight size={14} className="text-ivory-400 group-hover:text-brand-600 shrink-0" />
          </Link>
        ))}
      </div>
    </motion.div>
  );
}
