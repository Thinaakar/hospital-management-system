/** Server-side user record stored in Firestore (includes password hash). */

export interface DbUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: string;
  department?: string;
  status: 'Active' | 'Inactive' | 'Suspended';
  createdAt: string;
  updatedAt?: string;
}

export type PublicUser = Omit<DbUser, 'passwordHash'>;

export interface StoredRoleRecord {
  id: string;
  name: string;
  description: string;
  permissionIds: string[];
  isSystem: boolean;
  usersCount: number;
  createdAt: string;
}

export interface AppStatePayload {
  roles: StoredRoleRecord[];
  settings: Record<string, unknown>;
}

export interface ClinicalEncounterForm {
  chiefComplaint: string;
  consultationNotes: string;
  treatmentContent: string;
  labTests: string[];
  labPriority: string;
  labNotes: string;
  customLabTest: string;
}

export interface BillingStats {
  totalInvoiced: number;
  outstanding: number;
  paidCount: number;
  openCount: number;
  paymentTotal: number;
  pharmacyToday: number;
}

export const DEMO_SUPER_ADMIN = {
  email: 'admin@medixa.com',
  password: 'Admin@123',
  name: 'Admin',
  role: 'Super Admin' as const,
  id: 'USR-001',
};

export const SEED_STAFF_USER = {
  id: 'USR-002',
  email: 'divya@medixa.com',
  password: 'Divya@123',
  name: 'Divya',
  role: 'Receptionist' as const,
};
