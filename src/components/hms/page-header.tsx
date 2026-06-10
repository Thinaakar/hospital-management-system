'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function PageHeader({ title, description, action, className }: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn('flex flex-col sm:flex-row sm:items-center justify-between gap-4', className)}
    >
      <div>
        <h1 className="text-2xl font-display font-bold text-primary tracking-tight">{title}</h1>
        {description && <p className="text-sm text-ivory-500 font-heading mt-1">{description}</p>}
      </div>
      {action}
    </motion.div>
  );
}
