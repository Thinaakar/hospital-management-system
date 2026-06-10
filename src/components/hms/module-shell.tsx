'use client';

import { ModuleTabs } from '@/components/hms/module-tabs';
import type { AppModule } from '@/lib/navigation/modules';

interface ModuleShellProps {
  module: AppModule;
  children: React.ReactNode;
}

export function ModuleShell({ module, children }: ModuleShellProps) {
  return (
    <div className="space-y-5">
      <ModuleTabs tabs={module.tabs} />
      {children}
    </div>
  );
}
