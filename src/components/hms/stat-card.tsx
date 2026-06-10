'use client';

import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  tone?: 'brand' | 'success' | 'warning' | 'neutral';
}

const tones = {
  brand: 'bg-brand-50 text-brand-600',
  success: 'bg-success-50 text-success-600',
  warning: 'bg-warning-50 text-warning-600',
  neutral: 'bg-ivory-100 text-ivory-500',
};

export function StatCard({ label, value, icon, tone = 'brand' }: StatCardProps) {
  return (
    <div className="glass-card p-5 flex items-center gap-4">
      {icon && (
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', tones[tone])}>
          {icon}
        </div>
      )}
      <div>
        <p className="text-xl font-display font-bold text-primary">{value}</p>
        <p className="text-xs text-ivory-500 font-heading mt-0.5">{label}</p>
      </div>
    </div>
  );
}
