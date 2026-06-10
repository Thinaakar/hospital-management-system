'use client';

import { ClientOnly } from '@/components/ui/client-only';
import KPICards from '@/components/dashboard/kpi-cards';

export default function DashboardKPISection() {
  return (
    <ClientOnly fallback={<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 h-32 animate-pulse" />}>
      <KPICards />
    </ClientOnly>
  );
}
