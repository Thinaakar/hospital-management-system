'use client';

import { motion } from 'framer-motion';
import { UserPlus, CalendarDays, Stethoscope, FileText, CreditCard, Pill, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const steps = [
  { icon: UserPlus, label: 'Register', sub: 'Patient Management', color: 'text-gold bg-gold/10' },
  { icon: CalendarDays, label: 'Book Visit', sub: 'Appointments', color: 'text-blue-600 bg-blue-50' },
  { icon: Stethoscope, label: 'Consult', sub: 'Clinic / EMR', color: 'text-violet-600 bg-violet-50' },
  { icon: FileText, label: 'Invoice', sub: 'Billing', color: 'text-primary bg-ivory-100', highlight: true },
  { icon: CreditCard, label: 'Payment', sub: 'Billing', color: 'text-success bg-success-50', highlight: true },
];

interface BillingFlowBannerProps {
  className?: string;
}

export function BillingFlowBanner({ className }: BillingFlowBannerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn('glass-card p-5', className)}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <h3 className="text-sm font-heading font-semibold text-primary">Hospital billing flow</h3>
          <p className="text-xs text-ivory-500 mt-0.5">
            Services from the visit become an invoice here; payment is recorded separately.
            Pharmacy payments are handled at the pharmacy counter.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-ivory-500 shrink-0">
          <Pill size={14} className="text-gold" />
          <span>Pharmacy → POS only (not hospital invoice)</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {steps.map((step, i) => (
          <div key={step.label} className="flex items-center gap-2">
            <div
              className={cn(
                'flex items-center gap-2 px-3 py-2 rounded-xl border transition-colors',
                step.highlight ? 'border-gold/30 bg-gold/5' : 'border-ivory-200/50 bg-ivory-50/50',
              )}
            >
              <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center shrink-0', step.color)}>
                <step.icon size={15} />
              </div>
              <div>
                <p className="text-xs font-heading font-semibold text-primary">{step.label}</p>
                <p className="text-[10px] text-ivory-400">{step.sub}</p>
              </div>
            </div>
            {i < steps.length - 1 && (
              <ArrowRight size={14} className="text-ivory-300 hidden sm:block shrink-0" />
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
