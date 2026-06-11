/** Sidebar modules and in-page tab navigation. */

export interface ModuleTab {
  label: string;
  href: string;
}

export interface AppModule {
  id: string;
  label: string;
  href: string;
  /** Path prefixes that belong to this module (for active state). */
  prefixes: string[];
  tabs: ModuleTab[];
}

export const APP_MODULES: AppModule[] = [
  {
    id: 'patients',
    label: 'Patients',
    href: '/patients',
    prefixes: ['/patients'],
    tabs: [{ label: 'All Patients', href: '/patients' }],
  },
  {
    id: 'appointments',
    label: 'Appointments',
    href: '/appointments/booking',
    prefixes: ['/appointments'],
    tabs: [
      { label: 'Booking', href: '/appointments/booking' },
      { label: 'Queue', href: '/appointments/queue' },
    ],
  },
  {
    id: 'doctors',
    label: 'Doctors',
    href: '/doctors',
    prefixes: ['/doctors'],
    tabs: [
      { label: 'Doctors', href: '/doctors' },
      { label: 'Schedule', href: '/doctors/schedules' },
    ],
  },
  {
    id: 'clinical',
    label: 'Clinical',
    href: '/clinical/encounter',
    prefixes: ['/clinical', '/clinic', '/emr'],
    tabs: [
      { label: 'Encounter', href: '/clinical/encounter' },
      { label: 'Prescriptions', href: '/clinical/prescriptions' },
      { label: 'Timeline', href: '/clinical/timeline' },
    ],
  },
  {
    id: 'pharmacy',
    label: 'Pharmacy',
    href: '/pharmacy/payment',
    prefixes: ['/pharmacy'],
    tabs: [
      { label: 'Payment', href: '/pharmacy/payment' },
      { label: 'Inventory', href: '/pharmacy/inventory' },
      { label: 'Suppliers', href: '/pharmacy/suppliers' },
    ],
  },
  {
    id: 'reports',
    label: 'Reports',
    href: '/reports',
    prefixes: ['/reports', '/billing'],
    tabs: [{ label: 'Reports', href: '/reports' }],
  },
  {
    id: 'administration',
    label: 'Administration',
    href: '/admin/users',
    prefixes: ['/admin'],
    tabs: [
      { label: 'Users', href: '/admin/users' },
      { label: 'Roles', href: '/admin/roles' },
      { label: 'Permissions', href: '/admin/permissions' },
    ],
  },
];

export const SIDEBAR_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', prefixes: ['/dashboard'] },
  ...APP_MODULES.map((m) => ({ label: m.label, href: m.href, prefixes: m.prefixes })),
];

export function getModuleForPath(pathname: string): AppModule | undefined {
  return APP_MODULES.find((m) =>
    m.prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`)),
  );
}

export function isSidebarActive(pathname: string, prefixes: string[]): boolean {
  return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}
