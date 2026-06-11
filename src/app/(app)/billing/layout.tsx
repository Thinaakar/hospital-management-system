import { ModuleShell } from '@/components/hms/module-shell';
import { APP_MODULES } from '@/lib/navigation/modules';

const module = APP_MODULES.find((m) => m.id === 'reports')!;

export default function BillingLayout({ children }: { children: React.ReactNode }) {
  return <ModuleShell module={module}>{children}</ModuleShell>;
}
