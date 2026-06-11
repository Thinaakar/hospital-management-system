/** Hospital permission catalog — aligned with Core HMS modules. */

export interface PermissionDef {
  id: string;
  module: string;
  action: 'create' | 'read' | 'update' | 'delete';
  label: string;
}

export const HOSPITAL_PERMISSIONS: PermissionDef[] = [
  { id: 'dashboard.read', module: 'Dashboard', action: 'read', label: 'View dashboard' },

  { id: 'patients.read', module: 'Patient Management', action: 'read', label: 'View patients' },
  { id: 'patients.create', module: 'Patient Management', action: 'create', label: 'Register patients' },
  { id: 'patients.update', module: 'Patient Management', action: 'update', label: 'Edit patient records' },
  { id: 'patients.delete', module: 'Patient Management', action: 'delete', label: 'Remove patients' },

  { id: 'doctors.read', module: 'Doctor Management', action: 'read', label: 'View doctors & schedules' },
  { id: 'doctors.create', module: 'Doctor Management', action: 'create', label: 'Register doctors' },
  { id: 'doctors.update', module: 'Doctor Management', action: 'update', label: 'Manage schedules & shifts' },

  { id: 'appointments.read', module: 'Appointment Management', action: 'read', label: 'View appointments' },
  { id: 'appointments.create', module: 'Appointment Management', action: 'create', label: 'Book appointments' },
  { id: 'appointments.update', module: 'Appointment Management', action: 'update', label: 'Update queue & check-in' },
  { id: 'appointments.delete', module: 'Appointment Management', action: 'delete', label: 'Cancel appointments' },

  { id: 'clinic.read', module: 'Clinical', action: 'read', label: 'View encounters & consultations' },
  { id: 'clinic.create', module: 'Clinical', action: 'create', label: 'Start consultations & encounters' },
  { id: 'clinic.update', module: 'Clinical', action: 'update', label: 'Update diagnosis & treatment notes' },

  { id: 'emr.read', module: 'EMR', action: 'read', label: 'View timeline & medical records' },
  { id: 'emr.create', module: 'EMR', action: 'create', label: 'Create prescriptions & clinical records' },
  { id: 'emr.update', module: 'EMR', action: 'update', label: 'Update lab results & clinical records' },
  { id: 'emr.delete', module: 'EMR', action: 'delete', label: 'Delete clinical records' },

  { id: 'pharmacy.read', module: 'Pharmacy Management', action: 'read', label: 'View inventory & prescriptions' },
  { id: 'pharmacy.create', module: 'Pharmacy Management', action: 'create', label: 'Record pharmacy sales & payments' },
  { id: 'pharmacy.update', module: 'Pharmacy Management', action: 'update', label: 'Dispense prescriptions, stock & suppliers' },

  { id: 'billing.read', module: 'Billing & Reports', action: 'read', label: 'View invoices & payments' },
  { id: 'billing.create', module: 'Billing & Reports', action: 'create', label: 'Create invoices' },
  { id: 'billing.update', module: 'Billing & Reports', action: 'update', label: 'Record payments' },

  { id: 'reports.read', module: 'Billing & Reports', action: 'read', label: 'View financial reports' },

  { id: 'users.read', module: 'User Management', action: 'read', label: 'View users' },
  { id: 'users.create', module: 'User Management', action: 'create', label: 'Create users & roles' },
  { id: 'users.update', module: 'User Management', action: 'update', label: 'Edit users & permissions' },
  { id: 'users.delete', module: 'User Management', action: 'delete', label: 'Remove users & roles' },
];

export const ALL_PERMISSION_IDS = HOSPITAL_PERMISSIONS.map((p) => p.id);

export const PERMISSION_MODULES = [...new Set(HOSPITAL_PERMISSIONS.map((p) => p.module))];

export function permissionsByModule(): Record<string, PermissionDef[]> {
  return HOSPITAL_PERMISSIONS.reduce<Record<string, PermissionDef[]>>((acc, perm) => {
    if (!acc[perm.module]) acc[perm.module] = [];
    acc[perm.module].push(perm);
    return acc;
  }, {});
}

/** Default permission sets for built-in roles */
export const DEFAULT_ROLE_PERMISSIONS: Record<string, string[]> = {
  'Super Admin': ALL_PERMISSION_IDS,

  Admin: ALL_PERMISSION_IDS.filter((id) => !id.startsWith('users.delete')),

  Doctor: [
    'dashboard.read',
    'patients.read',
    'patients.update',
    'doctors.read',
    'appointments.read',
    'appointments.create',
    'clinic.read',
    'clinic.create',
    'clinic.update',
    'emr.read',
    'emr.create',
    'pharmacy.read',
    'reports.read',
  ],

  Nurse: [
    'dashboard.read',
    'patients.read',
    'patients.update',
    'appointments.read',
    'appointments.update',
    'clinic.read',
    'clinic.update',
    'emr.read',
    'emr.update',
    'pharmacy.read',
  ],

  Receptionist: [
    'dashboard.read',
    'patients.read',
    'patients.create',
    'patients.update',
    'doctors.read',
    'appointments.read',
    'appointments.create',
    'appointments.update',
    'billing.read',
  ],

  Attender: [
    'dashboard.read',
    'patients.read',
    'patients.create',
    'patients.update',
    'doctors.read',
    'appointments.read',
    'appointments.create',
    'appointments.update',
    'billing.read',
  ],

  'Lab Technician': [
    'dashboard.read',
    'patients.read',
    'emr.read',
    'emr.update',
    'reports.read',
  ],

  Pharmacist: [
    'dashboard.read',
    'patients.read',
    'emr.read',
    'pharmacy.read',
    'pharmacy.create',
    'pharmacy.update',
    'reports.read',
  ],

  Accountant: [
    'dashboard.read',
    'patients.read',
    'billing.read',
    'billing.create',
    'billing.update',
    'reports.read',
  ],

  'Billing Staff': [
    'dashboard.read',
    'patients.read',
    'billing.read',
    'billing.create',
    'billing.update',
    'reports.read',
  ],
};

export function hasPermission(rolePermissions: string[], permissionId: string): boolean {
  if (rolePermissions.includes('*') || rolePermissions.includes(permissionId)) return true;
  const [module] = permissionId.split('.');
  return rolePermissions.includes(`${module}.*`);
}
