import { getAdminFirestore } from '@/lib/firebase/admin';
import { appCollection } from '@/lib/firebase/collections';
import { hashPassword } from '@/lib/auth/password-server';
import { DEMO_SUPER_ADMIN, SEED_STAFF_USER } from '@/lib/data/db-types';
import { DEFAULT_ROLE_PERMISSIONS } from '@/lib/auth/permissions';
import {
  mockAppointments,
  mockDoctors,
  mockInvoices,
  mockPatients,
  mockPayments,
  mockPharmacySales,
  mockRoles,
  seedConsultations,
  seedDiagnoses,
  seedInventory,
  seedLabReports,
  seedMedicalHistory,
  seedPrescriptions,
  seedSuppliers,
  seedTreatmentNotes,
} from '@/lib/mock-data';
import { isCollectionEmpty } from '@/lib/firestore/app-data';
import { seedDocument } from '@/lib/firestore/app-writes';
import type { DbUser } from '@/lib/data/db-types';

const SEED_TABLES = [
  'users',
  'patients',
  'doctors',
  'appointments',
  'invoices',
  'payments',
  'pharmacy_sales',
  'consultations',
  'diagnoses',
  'treatment_notes',
  'medical_history',
  'prescriptions',
  'lab_reports',
  'inventory',
  'suppliers',
  'app_state',
] as const;

async function clearCollection(tableKey: string): Promise<number> {
  const db = getAdminFirestore();
  const snap = await appCollection(db, tableKey).get();
  if (snap.empty) return 0;
  const batch = db.batch();
  snap.docs.forEach((doc) => batch.delete(doc.ref));
  await batch.commit();
  return snap.size;
}

async function seedUsers(): Promise<void> {
  const admin: DbUser = {
    id: DEMO_SUPER_ADMIN.id,
    name: DEMO_SUPER_ADMIN.name,
    email: DEMO_SUPER_ADMIN.email.toLowerCase(),
    passwordHash: hashPassword(DEMO_SUPER_ADMIN.password),
    role: DEMO_SUPER_ADMIN.role,
    status: 'Active',
    createdAt: new Date().toISOString(),
  };
  await seedDocument('users', admin.id, admin as unknown as Record<string, unknown>);

  const staff: DbUser = {
    id: SEED_STAFF_USER.id,
    name: SEED_STAFF_USER.name,
    email: SEED_STAFF_USER.email.toLowerCase(),
    passwordHash: hashPassword(SEED_STAFF_USER.password),
    role: SEED_STAFF_USER.role,
    status: 'Active',
    createdAt: new Date().toISOString(),
  };
  await seedDocument('users', staff.id, staff as unknown as Record<string, unknown>);
}

async function runSeed(): Promise<string> {
  await seedUsers();

  for (const patient of mockPatients) {
    await seedDocument('patients', patient.id, patient as unknown as Record<string, unknown>);
  }
  for (const doctor of mockDoctors) {
    await seedDocument('doctors', doctor.id, doctor as unknown as Record<string, unknown>);
  }
  for (const apt of mockAppointments) {
    await seedDocument('appointments', apt.id, apt as unknown as Record<string, unknown>);
  }
  for (const invoice of mockInvoices) {
    await seedDocument('invoices', invoice.id, invoice as unknown as Record<string, unknown>);
  }
  for (const payment of mockPayments) {
    await seedDocument('payments', payment.id, payment as unknown as Record<string, unknown>);
  }
  for (const sale of mockPharmacySales) {
    await seedDocument('pharmacy_sales', sale.id, sale as unknown as Record<string, unknown>);
  }
  for (const record of seedConsultations) {
    await seedDocument('consultations', record.id, record as unknown as Record<string, unknown>);
  }
  for (const record of seedDiagnoses) {
    await seedDocument('diagnoses', record.id, record as unknown as Record<string, unknown>);
  }
  for (const record of seedTreatmentNotes) {
    await seedDocument('treatment_notes', record.id, record as unknown as Record<string, unknown>);
  }
  for (const record of seedMedicalHistory) {
    await seedDocument('medical_history', record.id, record as unknown as Record<string, unknown>);
  }
  for (const record of seedPrescriptions) {
    await seedDocument('prescriptions', record.id, record as unknown as Record<string, unknown>);
  }
  for (const record of seedLabReports) {
    await seedDocument('lab_reports', record.id, record as unknown as Record<string, unknown>);
  }
  for (const record of seedInventory) {
    await seedDocument('inventory', record.id, record as unknown as Record<string, unknown>);
  }
  for (const record of seedSuppliers) {
    await seedDocument('suppliers', record.id, record as unknown as Record<string, unknown>);
  }

  const roles = mockRoles.map((r) => ({
    id: r.id,
    name: r.name,
    description: r.description,
    permissionIds: DEFAULT_ROLE_PERMISSIONS[r.name] ?? [],
    isSystem: true,
    usersCount: r.usersCount,
    createdAt: r.createdAt,
  }));

  await seedDocument('app_state', 'default', { roles, settings: {} });

  return `Seeded 2 users, ${mockPatients.length} patients, ${mockDoctors.length} doctors, ${mockAppointments.length} appointments, and clinical/billing records.`;
}

export async function ensureSeeded(): Promise<{ seeded: boolean; message: string }> {
  const usersEmpty = await isCollectionEmpty('users');
  if (!usersEmpty) {
    return { seeded: false, message: 'Database already has users.' };
  }
  const message = await runSeed();
  return { seeded: true, message };
}

export async function forceReseed(): Promise<{ seeded: boolean; message: string }> {
  const counts: string[] = [];
  for (const table of SEED_TABLES) {
    const removed = await clearCollection(table);
    if (removed > 0) counts.push(`${table}: ${removed}`);
  }
  const message = await runSeed();
  return {
    seeded: true,
    message: `Cleared ${counts.length ? counts.join(', ') : 'nothing'}. ${message}`,
  };
}
