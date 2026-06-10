import { ModuleShell } from '@/components/hms/module-shell';
import { APP_MODULES } from '@/lib/navigation/modules';

const patientsModule = APP_MODULES.find((m) => m.id === 'patients')!;

export default function PatientsLayout({ children }: { children: React.ReactNode }) {
  return <ModuleShell module={patientsModule}>{children}</ModuleShell>;
}
