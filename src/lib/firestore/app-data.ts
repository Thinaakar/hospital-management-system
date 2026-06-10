import type { Firestore } from 'firebase-admin/firestore';
import { getAdminFirestore } from '@/lib/firebase/admin';
import { appCollection } from '@/lib/firebase/collections';
import type {
  AppStatePayload,
  BillingStats,
  ClinicalEncounterForm,
  DbUser,
  PublicUser,
  StoredRoleRecord,
} from '@/lib/data/db-types';
import { DEFAULT_ROLE_PERMISSIONS } from '@/lib/auth/permissions';
import { mockRoles } from '@/lib/mock-data';
import type {
  Appointment,
  ConsultationRecord,
  DiagnosisRecord,
  Doctor,
  Invoice,
  LabReportRecord,
  MedicalHistoryRecord,
  MedicineInventory,
  Patient,
  PaymentRecord,
  PharmacySale,
  PrescriptionRecord,
  SupplierRecord,
  TimelineEvent,
  TreatmentNote,
} from '@/lib/types';

function db(): Firestore {
  return getAdminFirestore();
}

function docData<T extends { id: string }>(id: string, data: Record<string, unknown>): T {
  return { id, ...data } as T;
}

async function listDocs<T extends { id: string }>(
  table: string,
  sort?: (a: T, b: T) => number,
): Promise<T[]> {
  const snap = await appCollection(db(), table).get();
  const items = snap.docs.map((d) => docData<T>(d.id, d.data() as Record<string, unknown>));
  return sort ? items.sort(sort) : items;
}

async function getDoc<T extends { id: string }>(table: string, id: string): Promise<T | null> {
  const doc = await appCollection(db(), table).doc(id).get();
  if (!doc.exists) return null;
  return docData<T>(doc.id, doc.data() as Record<string, unknown>);
}

export function toPublicUser(user: DbUser): PublicUser {
  const { passwordHash: _removed, ...rest } = user;
  return rest;
}

export function emptyEncounterForm(): ClinicalEncounterForm {
  return {
    chiefComplaint: '',
    consultationNotes: '',
    treatmentContent: '',
    labTests: [],
    labPriority: 'Routine',
    labNotes: '',
    customLabTest: '',
  };
}

function defaultRoles(): StoredRoleRecord[] {
  return mockRoles.map((r) => ({
    id: r.id,
    name: r.name,
    description: r.description,
    permissionIds: DEFAULT_ROLE_PERMISSIONS[r.name] ?? [],
    isSystem: true,
    usersCount: r.usersCount,
    createdAt: r.createdAt,
  }));
}

// ── Users ─────────────────────────────────────────────────────

export async function listUsers(): Promise<DbUser[]> {
  return listDocs<DbUser>('users', (a, b) => a.name.localeCompare(b.name));
}

export async function getUserById(id: string): Promise<DbUser | null> {
  return getDoc<DbUser>('users', id);
}

export async function getUserByEmail(email: string): Promise<DbUser | null> {
  const snap = await appCollection(db(), 'users')
    .where('email', '==', email.trim().toLowerCase())
    .limit(1)
    .get();
  if (snap.empty) return null;
  const doc = snap.docs[0];
  return docData<DbUser>(doc.id, doc.data() as Record<string, unknown>);
}

// ── Patients ──────────────────────────────────────────────────

export async function listPatients(): Promise<Patient[]> {
  return listDocs<Patient>('patients', (a, b) => a.name.localeCompare(b.name));
}

export async function getPatient(id: string): Promise<Patient | null> {
  return getDoc<Patient>('patients', id);
}

export async function findPatientByName(name: string): Promise<Patient | null> {
  const patients = await listPatients();
  const normalized = name.trim().toLowerCase();
  return patients.find((p) => p.name.toLowerCase() === normalized) ?? null;
}

export async function isPatientEmailTaken(email: string): Promise<boolean> {
  const normalized = email.trim().toLowerCase();
  const snap = await appCollection(db(), 'patients')
    .where('email', '==', normalized)
    .limit(1)
    .get();
  return !snap.empty;
}

// ── Doctors ───────────────────────────────────────────────────

export async function listDoctors(): Promise<Doctor[]> {
  return listDocs<Doctor>('doctors', (a, b) => a.name.localeCompare(b.name));
}

export async function getDoctor(id: string): Promise<Doctor | null> {
  return getDoc<Doctor>('doctors', id);
}

export async function getDoctorByEmail(email: string): Promise<Doctor | null> {
  const snap = await appCollection(db(), 'doctors')
    .where('email', '==', email.trim().toLowerCase())
    .limit(1)
    .get();
  if (snap.empty) return null;
  const doc = snap.docs[0];
  return docData<Doctor>(doc.id, doc.data() as Record<string, unknown>);
}

export async function findDoctorByName(name: string): Promise<Doctor | null> {
  const doctors = await listDoctors();
  const normalized = name.trim().toLowerCase();
  return doctors.find((d) => d.name.toLowerCase() === normalized) ?? null;
}

export async function isDoctorEmailTaken(email: string): Promise<boolean> {
  const normalized = email.trim().toLowerCase();
  const snap = await appCollection(db(), 'doctors')
    .where('email', '==', normalized)
    .limit(1)
    .get();
  return !snap.empty;
}

// ── Appointments ──────────────────────────────────────────────

export async function listAppointments(): Promise<Appointment[]> {
  return listDocs<Appointment>('appointments', (a, b) =>
    `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`),
  );
}

export async function getAppointment(id: string): Promise<Appointment | null> {
  return getDoc<Appointment>('appointments', id);
}

export async function listTodaysAppointments(): Promise<Appointment[]> {
  const today = new Date().toISOString().slice(0, 10);
  const all = await listAppointments();
  return all.filter((a) => a.date === today);
}

export async function listEncounterAppointments(): Promise<Appointment[]> {
  const today = new Date().toISOString().slice(0, 10);
  const all = await listAppointments();
  return all.filter(
    (a) =>
      a.date === today &&
      (a.status === 'In Progress' || a.status === 'Confirmed' || a.status === 'Scheduled'),
  );
}

export async function getActiveVisitAppointment(): Promise<Appointment | undefined> {
  const all = await listAppointments();
  return all.find((a) => a.status === 'In Progress');
}

// ── Clinical ──────────────────────────────────────────────────

export async function listConsultations(): Promise<ConsultationRecord[]> {
  return listDocs<ConsultationRecord>('consultations', (a, b) => b.date.localeCompare(a.date));
}

export async function listDiagnoses(): Promise<DiagnosisRecord[]> {
  return listDocs<DiagnosisRecord>('diagnoses', (a, b) => b.date.localeCompare(a.date));
}

export async function listTreatmentNotes(): Promise<TreatmentNote[]> {
  return listDocs<TreatmentNote>('treatment_notes', (a, b) => b.date.localeCompare(a.date));
}

export async function listMedicalHistory(): Promise<MedicalHistoryRecord[]> {
  return listDocs<MedicalHistoryRecord>('medical_history', (a, b) => b.date.localeCompare(a.date));
}

export async function listPrescriptions(): Promise<PrescriptionRecord[]> {
  return listDocs<PrescriptionRecord>('prescriptions', (a, b) => b.date.localeCompare(a.date));
}

export async function getPrescription(id: string): Promise<PrescriptionRecord | null> {
  return getDoc<PrescriptionRecord>('prescriptions', id);
}

export async function listLabReports(): Promise<LabReportRecord[]> {
  return listDocs<LabReportRecord>('lab_reports', (a, b) => b.date.localeCompare(a.date));
}

export async function listInventory(): Promise<MedicineInventory[]> {
  return listDocs<MedicineInventory>('inventory', (a, b) => a.name.localeCompare(b.name));
}

export async function listSuppliers(): Promise<SupplierRecord[]> {
  return listDocs<SupplierRecord>('suppliers', (a, b) => a.name.localeCompare(b.name));
}

export function getStockStatus(item: MedicineInventory): 'In Stock' | 'Low Stock' | 'Critical' {
  if (item.stock <= item.minStock * 0.5) return 'Critical';
  if (item.stock <= item.minStock) return 'Low Stock';
  return 'In Stock';
}

export async function listLowStockItems(): Promise<MedicineInventory[]> {
  const items = await listInventory();
  return items.filter((i) => getStockStatus(i) !== 'In Stock');
}

export async function getPatientTimeline(patientName?: string): Promise<TimelineEvent[]> {
  const events: TimelineEvent[] = [];
  const push = (
    list: { id: string; patientName: string; patientId?: string; date: string },
    type: string,
    title: string,
    description: string,
  ) => {
    if (patientName && list.patientName !== patientName) return;
    events.push({
      id: list.id,
      patientName: list.patientName,
      patientId: list.patientId,
      date: list.date,
      type,
      title,
      description,
    });
  };

  const [consultations, diagnoses, notes, history, prescriptions, labs] = await Promise.all([
    listConsultations(),
    listDiagnoses(),
    listTreatmentNotes(),
    listMedicalHistory(),
    listPrescriptions(),
    listLabReports(),
  ]);

  consultations.forEach((r) => push(r, 'Consultation', 'Consultation', r.chiefComplaint));
  diagnoses.forEach((r) => push(r, 'Diagnosis', r.diagnosis, r.code));
  notes.forEach((r) => push(r, 'Treatment', 'Treatment Note', r.content.slice(0, 80)));
  history.forEach((r) => push(r, 'History', r.condition, r.category));
  prescriptions.forEach((r) =>
    push(r, 'Prescription', r.medication, `${r.dosage} — ${r.frequency}`),
  );
  labs.forEach((r) => push(r, 'Lab', r.testName, r.status));

  return events.sort((a, b) => b.date.localeCompare(a.date));
}

export async function loadClinicalEncounter(appointmentId: string): Promise<ClinicalEncounterForm> {
  const apt = await getAppointment(appointmentId);
  const base = emptyEncounterForm();
  if (!apt) return base;

  const [consultations, notes, labs] = await Promise.all([
    listConsultations(),
    listTreatmentNotes(),
    listLabReports(),
  ]);

  const consultation = consultations.find((c) => c.appointmentId === appointmentId);
  const treatmentNote = notes.find((t) => t.appointmentId === appointmentId);
  const labReports = labs.filter((l) => l.appointmentId === appointmentId);

  return {
    ...base,
    chiefComplaint:
      consultation?.chiefComplaint ??
      apt.notes?.trim() ??
      `${apt.type} visit — ${apt.department}`,
    consultationNotes: consultation?.notes ?? '',
    treatmentContent: treatmentNote?.content ?? '',
    labTests: labReports.map((l) => l.testName),
    labPriority: labReports[0]?.priority ?? 'Routine',
    labNotes: labReports[0]?.notes ?? '',
  };
}

// ── Billing ───────────────────────────────────────────────────

export async function listInvoices(): Promise<Invoice[]> {
  return listDocs<Invoice>('invoices', (a, b) => b.date.localeCompare(a.date));
}

export async function getInvoice(id: string): Promise<Invoice | null> {
  return getDoc<Invoice>('invoices', id);
}

export async function getInvoiceByAppointmentId(appointmentId: string): Promise<Invoice | null> {
  const invoices = await listInvoices();
  return invoices.find((i) => i.appointmentId === appointmentId) ?? null;
}

export async function listOpenInvoices(): Promise<Invoice[]> {
  const invoices = await listInvoices();
  const result: Invoice[] = [];
  for (const invoice of invoices) {
    const status = await getInvoiceDisplayStatus(invoice);
    if (status === 'Pending' || status === 'Partially Paid' || status === 'Overdue') {
      result.push({ ...invoice, status });
    }
  }
  return result;
}

export async function listPayments(): Promise<PaymentRecord[]> {
  return listDocs<PaymentRecord>('payments', (a, b) => b.date.localeCompare(a.date));
}

export async function listPaymentsForInvoice(invoiceId: string): Promise<PaymentRecord[]> {
  const payments = await listPayments();
  return payments.filter((p) => p.invoiceId === invoiceId);
}

export async function getInvoicePaidAmount(invoiceId: string): Promise<number> {
  const payments = await listPaymentsForInvoice(invoiceId);
  return payments.reduce((sum, p) => sum + p.amount, 0);
}

export async function getInvoiceDisplayStatus(invoice: Invoice): Promise<Invoice['status']> {
  const paid = await getInvoicePaidAmount(invoice.id);
  if (paid <= 0) return invoice.status === 'Cancelled' ? 'Cancelled' : 'Pending';
  if (paid >= invoice.total) return 'Paid';
  return 'Partially Paid';
}

export async function listPharmacySales(): Promise<PharmacySale[]> {
  return listDocs<PharmacySale>('pharmacy_sales', (a, b) => b.date.localeCompare(a.date));
}

export async function getBillingStats(): Promise<BillingStats> {
  const [invoices, payments, sales] = await Promise.all([
    listInvoices(),
    listPayments(),
    listPharmacySales(),
  ]);

  const totalInvoiced = invoices.reduce((sum, i) => sum + i.total, 0);
  let outstanding = 0;
  let paidCount = 0;
  let openCount = 0;

  for (const invoice of invoices) {
    const paid = await getInvoicePaidAmount(invoice.id);
    outstanding += Math.max(0, invoice.total - paid);
    const status = await getInvoiceDisplayStatus(invoice);
    if (status === 'Paid') paidCount += 1;
    if (status === 'Pending' || status === 'Partially Paid') openCount += 1;
  }

  const paymentTotal = payments.reduce((sum, p) => sum + p.amount, 0);
  const today = new Date().toISOString().slice(0, 10);
  const pharmacyToday = sales
    .filter((s) => s.date === today && s.status === 'Completed')
    .reduce((sum, s) => sum + s.amount, 0);

  return { totalInvoiced, outstanding, paidCount, openCount, paymentTotal, pharmacyToday };
}

// ── App state ─────────────────────────────────────────────────

export async function getAppState(): Promise<AppStatePayload> {
  const doc = await appCollection(db(), 'app_state').doc('default').get();
  if (!doc.exists) {
    return { roles: defaultRoles(), settings: {} };
  }
  const data = doc.data() as Partial<AppStatePayload>;
  return {
    roles: data.roles?.length ? data.roles : defaultRoles(),
    settings: data.settings ?? {},
  };
}

export async function getRoleById(id: string): Promise<StoredRoleRecord | null> {
  const state = await getAppState();
  return state.roles.find((r) => r.id === id) ?? null;
}

export async function isCollectionEmpty(tableKey: string): Promise<boolean> {
  const snap = await appCollection(db(), tableKey).limit(1).get();
  return snap.empty;
}

export async function getDashboardKpis() {
  const [patients, todaysAppointments, billing, lowStock] = await Promise.all([
    listPatients(),
    listTodaysAppointments(),
    getBillingStats(),
    listLowStockItems(),
  ]);
  return {
    patients: patients.length,
    appointmentsToday: todaysAppointments.length,
    outstanding: billing.outstanding,
    lowStockCount: lowStock.length,
    pharmacyToday: billing.pharmacyToday,
  };
}
