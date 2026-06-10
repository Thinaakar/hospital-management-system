import { ModuleShell } from '@/components/hms/module-shell';
import { APP_MODULES } from '@/lib/navigation/modules';

const module = APP_MODULES.find((m) => m.id === 'administration')!;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <ModuleShell module={module}>{children}</ModuleShell>;
}
