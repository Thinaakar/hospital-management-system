/**
 * Unified HMS data access — mock data + localStorage in one place.
 * Use this module instead of calling individual stores from pages.
 */

import { mockAppointments, mockDoctors, mockInvoices, mockPatients, mockPayments, mockPharmacySales } from '@/lib/mock-data';
import type { Appointment, AppointmentStatus, ConsultationRecord, Doctor, Invoice, InvoiceItem, Patient, PaymentRecord, PharmacySale, PrescriptionRecord } from '@/lib/types';
import {
  addStoredInvoice,
  addStoredPayment,
  addStoredPharmacySale,
  getStoredInvoices,
  getStoredPayments,
  getStoredPharmacySales,
  updateStoredInvoice,
} from '@/lib/forms/billing-store';
import {
  addRegisteredAppointment,
  getRegisteredAppointments,
  updateRegisteredAppointment,
} from '@/lib/forms/registered-appointments-store';
import {
  getAppointmentStatusOverrides,
  setAppointmentStatusOverride,
} from '@/lib/forms/appointment-status-store';
import {
  addRegisteredDoctor,
  getRegisteredDoctors,
  isDoctorEmailTaken as isDoctorEmailTakenInStore,
} from '@/lib/forms/registered-doctors-store';
import {
  addRegisteredPatient,
  getRegisteredPatients,
  isEmailTaken as isPatientEmailTakenInStore,
} from '@/lib/forms/registered-patients-store';
import { addStoredUser, deleteStoredUser, getStoredUsers, resetStoredUserPassword, updateStoredUser, type StoredUser } from '@/lib/auth/demo-users';
import {
  addConsultation,
  addLabReport,
  addTreatmentNote,
  getConsultations,
  getLabReports,
  getPrescriptions,
  getTreatmentNotes,
  markPrescriptionReceived,
  updatePrescriptionDispensed,
  completeConsultationForAppointment,
  removeClinicalRecord,
} from '@/lib/data/hms-records';
import { updateRecord } from '@/lib/forms/clinical-store';

export interface PatientOption {
  id: string;
  name: string;
}

export interface DoctorOption {
  id: string;
  name: string;
  department: string;
  email: string;
}

/** Demo seed IDs pinned to today's date so queue/billing always show data. */
const DEMO_TODAY_APPOINTMENT_IDS = new Set(['APT-001', 'APT-002']);
const DEMO_TODAY_SALE_IDS = new Set(['SAL-001', 'SAL-002']);

function demoToday(): string {
  return new Date().toISOString().slice(0, 10);
}

function withDemoTodayDates(appointments: Appointment[]): Appointment[] {
  const today = demoToday();
  return appointments.map((a) =>
    DEMO_TODAY_APPOINTMENT_IDS.has(a.id) ? { ...a, date: today } : a,
  );
}

function withDemoTodaySales(sales: PharmacySale[]): PharmacySale[] {
  const today = demoToday();
  return sales.map((s) => (DEMO_TODAY_SALE_IDS.has(s.id) ? { ...s, date: today } : s));
}

// ── Read ────────────────────────────────────────────────────────────────────

export function getAllPatients(): Patient[] {
  if (typeof window === 'undefined') return mockPatients;
  return [...mockPatients, ...getRegisteredPatients()];
}

export function getAllDoctors(): Doctor[] {
  if (typeof window === 'undefined') return mockDoctors;
  return [...mockDoctors, ...getRegisteredDoctors()];
}

function applyAppointmentStatus(appointments: Appointment[]): Appointment[] {
  if (typeof window === 'undefined') return appointments;
  const overrides = getAppointmentStatusOverrides();
  return appointments.map((a) => (overrides[a.id] ? { ...a, status: overrides[a.id] } : a));
}

export function getAllAppointments(): Appointment[] {
  if (typeof window === 'undefined') return mockAppointments;
  const merged = withDemoTodayDates([...mockAppointments, ...getRegisteredAppointments()]);
  return applyAppointmentStatus(merged);
}

export function getAppointmentById(id: string): Appointment | undefined {
  return getAllAppointments().find((a) => a.id === id);
}

export function getPatientOptions(): PatientOption[] {
  return getAllPatients().map((p) => ({ id: p.id, name: p.name }));
}

export function getDoctorOptions(): DoctorOption[] {
  return getAllDoctors().map((d) => ({
    id: d.id,
    name: d.name,
    department: d.department,
    email: d.email,
  }));
}

export function findPatientByName(name: string): PatientOption | undefined {
  return getPatientOptions().find((p) => p.name === name);
}

export function findDoctorByName(name: string): DoctorOption | undefined {
  return getDoctorOptions().find((d) => d.name === name);
}

export function findDoctorByEmail(email: string): Doctor | undefined {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return undefined;
  return getAllDoctors().find((d) => d.email.toLowerCase() === normalized);
}

export function isPatientEmailTaken(email: string): boolean {
  return isPatientEmailTakenInStore(
    email,
    mockPatients.map((p) => p.email),
  );
}

export function isDoctorEmailTaken(email: string): boolean {
  return isDoctorEmailTakenInStore(
    email,
    mockDoctors.map((d) => d.email),
  );
}

// ── Write (with entity sync) ───────────────────────────────────────────────

/** Create patient profile */
export function addPatient(input: {
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  bloodGroup: string;
  address: string;
  department: string;
  assignedDoctor: string;
  status: string;
}): Patient {
  return addRegisteredPatient(input);
}

/** Create doctor profile (clinical directory) */
export function addDoctor(input: {
  name: string;
  specialization: string;
  department: string;
  phone?: string;
  email?: string;
  experience?: string;
  consultationFee?: string;
  status?: string;
}): Doctor {
  return addRegisteredDoctor(input);
}

/**
 * Create login user. When role is Doctor, also creates a linked doctor profile
 * if one does not already exist for that email.
 */
export function addUser(input: {
  name: string;
  email: string;
  password: string;
  role: string;
}): StoredUser {
  const user = addStoredUser(input);
  if (input.role === 'Doctor') {
    syncDoctorProfileFromUser(user);
  }
  return user;
}

export function updateUser(
  id: string,
  patch: Partial<Pick<StoredUser, 'name' | 'email' | 'role'>>,
): StoredUser {
  const user = updateStoredUser(id, patch);
  if (user.role === 'Doctor') {
    syncDoctorProfileFromUser(user);
  }
  return user;
}

export function deleteUser(id: string): void {
  deleteStoredUser(id);
}

export function resetUserPassword(id: string, password: string): StoredUser {
  return resetStoredUserPassword(id, password);
}

/** Book appointment — patient & doctor must exist in getAllPatients/getAllDoctors */
export function bookAppointment(input: {
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  time: string;
  duration: string;
  type: string;
  priority: string;
  notes?: string;
}): Appointment {
  return addRegisteredAppointment(input);
}

// ── Entity sync ───────────────────────────────────────────────────────────

function syncDoctorProfileFromUser(user: StoredUser): void {
  if (user.role !== 'Doctor') return;
  if (findDoctorByEmail(user.email)) return;

  addRegisteredDoctor({
    name: user.name,
    email: user.email,
    specialization: 'General Practice',
    department: user.department || 'General',
    status: 'Available',
  });
}

/** Appointments booked today (for queue integration) */
export function getTodaysAppointments(): Appointment[] {
  const today = new Date().toISOString().slice(0, 10);
  return getAllAppointments().filter((a) => a.date === today);
}

export function getStoredUserCount(): number {
  return getStoredUsers().length;
}

// ── Billing (single source of truth) ────────────────────────────────────────

export interface BillingStats {
  totalInvoiced: number;
  outstanding: number;
  paidCount: number;
  openCount: number;
  paymentTotal: number;
  pharmacyToday: number;
}

function isMockInvoice(id: string): boolean {
  return mockInvoices.some((i) => i.id === id);
}

function mergeInvoices(): Invoice[] {
  const stored = getStoredInvoices();
  const storedIds = new Set(stored.map((i) => i.id));
  const seed = mockInvoices.filter((i) => !storedIds.has(i.id));
  return [...stored, ...seed];
}

function mergePayments(): PaymentRecord[] {
  const stored = getStoredPayments();
  const storedIds = new Set(stored.map((p) => p.id));
  const seed = mockPayments.filter((p) => !storedIds.has(p.id));
  return [...stored, ...seed];
}

function mergePharmacySales(): PharmacySale[] {
  const stored = getStoredPharmacySales();
  const storedIds = new Set(stored.map((s) => s.id));
  const seed = mockPharmacySales.filter((s) => !storedIds.has(s.id));
  return [...stored, ...seed];
}

export function getAllInvoices(): Invoice[] {
  if (typeof window === 'undefined') return mockInvoices;
  return mergeInvoices();
}

export function getOpenInvoices(): Invoice[] {
  return getAllInvoices().filter(
    (i) => i.status === 'Pending' || i.status === 'Partially Paid' || i.status === 'Overdue',
  );
}

export function getAllPayments(): PaymentRecord[] {
  if (typeof window === 'undefined') return mockPayments;
  return mergePayments();
}

export function getAllPharmacySales(): PharmacySale[] {
  if (typeof window === 'undefined') return mockPharmacySales;
  return withDemoTodaySales(mergePharmacySales());
}

export function getPaymentsForInvoice(invoiceId: string): PaymentRecord[] {
  return getAllPayments().filter((p) => p.invoiceId === invoiceId);
}

export function getInvoicePaidAmount(invoiceId: string): number {
  return getPaymentsForInvoice(invoiceId).reduce((sum, p) => sum + p.amount, 0);
}

function nextInvoiceId(): string {
  const year = new Date().getFullYear();
  const existing = getAllInvoices().filter((i) => i.id.startsWith(`INV-${year}-`));
  const seq = existing.length + 1;
  return `INV-${year}-${String(seq).padStart(3, '0')}`;
}

function nextPaymentId(): string {
  const existing = getAllPayments();
  const seq = existing.length + 1;
  return `TXN-${9000 + seq}`;
}

function nextSaleId(): string {
  const existing = getAllPharmacySales();
  const seq = existing.length + 1;
  return `SAL${String(seq).padStart(3, '0')}`;
}

function resolveInvoiceStatus(invoice: Invoice): Invoice['status'] {
  const paid = getInvoicePaidAmount(invoice.id);
  if (paid <= 0) return invoice.status === 'Cancelled' ? 'Cancelled' : 'Pending';
  if (paid >= invoice.total) return 'Paid';
  return 'Partially Paid';
}

function syncInvoiceStatus(invoiceId: string): void {
  const invoice = getAllInvoices().find((i) => i.id === invoiceId);
  if (!invoice || isMockInvoice(invoiceId)) return;

  const nextStatus = resolveInvoiceStatus(invoice);
  if (nextStatus === invoice.status) return;
  updateStoredInvoice({ ...invoice, status: nextStatus });
}

/** Live status from linked payments (use when rendering invoice lists) */
export function getInvoiceDisplayStatus(invoice: Invoice): Invoice['status'] {
  return resolveInvoiceStatus(invoice);
}

/** Create invoice after consultation / services — billing staff action */
export function createInvoice(input: {
  patientName: string;
  doctorName?: string;
  amount: number;
  description: string;
  source?: string;
  appointmentId?: string;
}): Invoice {
  const patient = findPatientByName(input.patientName);
  const doctor = input.doctorName ? findDoctorByName(input.doctorName) : undefined;

  let amount = input.amount;
  if ((!amount || amount <= 0) && doctor) {
    const fullDoctor = getAllDoctors().find((d) => d.name === doctor.name);
    amount = fullDoctor?.consultationFee ?? 0;
  }

  const category = input.source || 'Consultation';
  const item: InvoiceItem = {
    description: input.description.trim(),
    quantity: 1,
    unitPrice: amount,
    total: amount,
    category,
  };

  const today = new Date().toISOString().slice(0, 10);
  const due = new Date();
  due.setDate(due.getDate() + 30);

  const invoice: Invoice = {
    id: nextInvoiceId(),
    patientId: patient?.id ?? `P${Date.now()}`,
    patientName: input.patientName.trim(),
    appointmentId: input.appointmentId,
    date: today,
    dueDate: due.toISOString().slice(0, 10),
    items: [item],
    subtotal: amount,
    tax: 0,
    discount: 0,
    total: amount,
    status: 'Pending',
  };

  return addStoredInvoice(invoice);
}

/** Bill a completed appointment using doctor consultation fee */
export function getInvoiceByAppointmentId(appointmentId: string): Invoice | undefined {
  return getAllInvoices().find((i) => i.appointmentId === appointmentId);
}

export function createInvoiceFromAppointment(appointmentId: string): Invoice | null {
  const appointment = getAppointmentById(appointmentId);
  if (!appointment) return null;

  if (appointment.status !== 'Completed') {
    throw new Error('Complete the visit before generating an invoice.');
  }

  const existing = getInvoiceByAppointmentId(appointmentId);
  if (existing) return existing;

  const doctor = getAllDoctors().find((d) => d.id === appointment.doctorId);
  const fee = doctor?.consultationFee ?? 200;

  return createInvoice({
    patientName: appointment.patientName,
    doctorName: appointment.doctorName,
    amount: fee,
    description: `${appointment.type} — ${appointment.department}`,
    source: 'Consultation',
    appointmentId,
  });
}

/** Record payment — optionally linked to an invoice; updates invoice status */
export function recordPayment(input: {
  patientName: string;
  amount: number;
  method: PaymentRecord['method'];
  invoiceId?: string;
  date?: string;
  status?: PaymentRecord['status'];
  notes?: string;
}): PaymentRecord {
  const patient = findPatientByName(input.patientName);
  const today = new Date().toISOString().slice(0, 10);

  const payment: PaymentRecord = {
    id: nextPaymentId(),
    patientId: patient?.id,
    patientName: input.patientName.trim(),
    invoiceId: input.invoiceId,
    amount: input.amount,
    method: input.method,
    date: input.date?.slice(0, 10) || today,
    status: input.status ?? 'Completed',
    notes: input.notes?.trim(),
  };

  addStoredPayment(payment);

  if (input.invoiceId) {
    syncInvoiceStatus(input.invoiceId);
  }

  return payment;
}

/** Pharmacy POS sale — separate from hospital invoice */
export function recordPharmacySale(input: {
  customer: string;
  medication: string;
  quantity: number;
  amount: number;
  date?: string;
  payment?: PharmacySale['payment'];
  status?: PharmacySale['status'];
  prescriptionId?: string;
  appointmentId?: string;
}): PharmacySale {
  const patient = findPatientByName(input.customer);
  const today = new Date().toISOString().slice(0, 10);

  const sale: PharmacySale = {
    id: nextSaleId(),
    customer: input.customer.trim(),
    patientId: patient?.id,
    prescriptionId: input.prescriptionId,
    appointmentId: input.appointmentId,
    items: `${input.medication.trim()} x${input.quantity}`,
    amount: input.amount,
    date: input.date?.slice(0, 10) || today,
    payment: input.payment ?? 'Cash',
    status: input.status ?? 'Completed',
  };

  return addStoredPharmacySale(sale);
}

// ── Visit workflow (appointment → clinical → pharmacy → billing) ───────────

export function updateAppointmentStatus(id: string, status: AppointmentStatus): Appointment | null {
  const isSeed = mockAppointments.some((a) => a.id === id);
  if (isSeed) {
    setAppointmentStatusOverride(id, status);
    return getAppointmentById(id) ?? null;
  }
  return updateRegisteredAppointment(id, { status });
}

export function checkInAppointment(appointmentId: string): Appointment | null {
  const apt = getAppointmentById(appointmentId);
  if (!apt || apt.status !== 'Scheduled') return null;
  return updateAppointmentStatus(appointmentId, 'Confirmed');
}

export function startVisitFromAppointment(appointmentId: string): ConsultationRecord | null {
  const apt = getAppointmentById(appointmentId);
  if (!apt) return null;
  if (apt.status === 'Completed' || apt.status === 'Cancelled' || apt.status === 'No Show') {
    return null;
  }

  updateAppointmentStatus(appointmentId, 'In Progress');

  const existing = getConsultations().find((c) => c.appointmentId === appointmentId);
  if (existing) return existing;

  return addConsultation({
    patientName: apt.patientName,
    doctorName: apt.doctorName,
    chiefComplaint: apt.notes?.trim() || `${apt.type} visit — ${apt.department}`,
    notes: `Linked to appointment ${appointmentId}`,
    appointmentId,
    status: 'In Progress',
  });
}

export function completeVisit(appointmentId: string): Appointment | null {
  const apt = getAppointmentById(appointmentId);
  if (!apt || apt.status !== 'In Progress') return null;

  updateAppointmentStatus(appointmentId, 'Completed');
  completeConsultationForAppointment(appointmentId);
  return getAppointmentById(appointmentId) ?? null;
}

/** Send prescription to pharmacy queue — payment completed separately on Pharmacy → Payment */
export function sendPrescriptionToPharmacy(prescriptionId: string): PrescriptionRecord | null {
  return markPrescriptionReceived(prescriptionId);
}

/** Record pharmacy payment for a received prescription and mark it dispensed */
export function completePharmacyPaymentFromPrescription(
  prescriptionId: string,
  input: {
    customer: string;
    medication: string;
    quantity: number;
    amount: number;
    date?: string;
    payment?: PharmacySale['payment'];
    status?: PharmacySale['status'];
  },
): PharmacySale | null {
  const rx = getPrescriptions().find((p) => p.id === prescriptionId);
  if (!rx || rx.dispensed) return null;

  const sale = recordPharmacySale({
    customer: input.customer.trim() || rx.patientName,
    medication: input.medication,
    quantity: input.quantity,
    amount: input.amount,
    date: input.date,
    payment: input.payment,
    status: input.status,
    prescriptionId: rx.id,
    appointmentId: rx.appointmentId,
  });

  updatePrescriptionDispensed(prescriptionId);
  return sale;
}

/** @deprecated Use sendPrescriptionToPharmacy + completePharmacyPaymentFromPrescription */
export function dispensePrescription(prescriptionId: string): PharmacySale | null {
  const rx = getPrescriptions().find((p) => p.id === prescriptionId);
  if (!rx || rx.dispensed) return null;

  const qty = 10;
  const amount = qty * 5;

  const sale = recordPharmacySale({
    customer: rx.patientName,
    medication: rx.medication,
    quantity: qty,
    amount,
    prescriptionId: rx.id,
    appointmentId: rx.appointmentId,
  });

  updatePrescriptionDispensed(prescriptionId);
  return sale;
}

export function getActiveVisitAppointmentId(): string | undefined {
  return getAllAppointments().find((a) => a.status === 'In Progress')?.id;
}

export function getActiveVisitAppointment(): Appointment | undefined {
  const id = getActiveVisitAppointmentId();
  return id ? getAppointmentById(id) : undefined;
}

export function getEncounterAppointments(): Appointment[] {
  return getTodaysAppointments().filter(
    (a) =>
      a.status === 'In Progress' ||
      a.status === 'Confirmed' ||
      a.status === 'Scheduled',
  );
}

export const COMMON_LAB_TESTS = [
  'Complete Blood Count (CBC)',
  'Liver Function Test (LFT)',
  'Kidney Function Test (KFT)',
  'Blood Sugar (FBS/RBS)',
  'HbA1c',
  'Lipid Profile',
  'Thyroid Profile (TSH)',
  'Urinalysis',
  'Chest X-Ray',
  'ECG',
  'Urine Culture',
  'Vitamin D',
];

export interface ClinicalEncounterForm {
  chiefComplaint: string;
  consultationNotes: string;
  treatmentContent: string;
  labTests: string[];
  labPriority: string;
  labNotes: string;
  customLabTest: string;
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

export function loadClinicalEncounter(appointmentId: string): ClinicalEncounterForm {
  const apt = getAppointmentById(appointmentId);
  const base = emptyEncounterForm();
  if (!apt) return base;

  const consultation = getConsultations().find((c) => c.appointmentId === appointmentId);
  const treatmentNote = getTreatmentNotes().find((t) => t.appointmentId === appointmentId);
  const labReports = getLabReports().filter((l) => l.appointmentId === appointmentId);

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

export function saveClinicalEncounter(appointmentId: string, data: ClinicalEncounterForm): void {
  const apt = getAppointmentById(appointmentId);
  if (!apt) throw new Error('Appointment not found');
  if (apt.status === 'Completed' || apt.status === 'Cancelled' || apt.status === 'No Show') {
    throw new Error('This visit is already closed');
  }
  if (!data.chiefComplaint.trim()) {
    throw new Error('Chief complaint is required');
  }

  const { patientName, doctorName } = apt;

  const existingCon = getConsultations().find((c) => c.appointmentId === appointmentId);
  if (existingCon) {
    updateRecord('consultations', existingCon.id, {
      chiefComplaint: data.chiefComplaint.trim(),
      notes: data.consultationNotes.trim() || undefined,
    });
  } else {
    addConsultation({
      patientName,
      doctorName,
      chiefComplaint: data.chiefComplaint.trim(),
      notes: data.consultationNotes.trim() || undefined,
      appointmentId,
      status: apt.status === 'In Progress' ? 'In Progress' : 'Scheduled',
    });
  }

  if (data.treatmentContent.trim()) {
    const existingNote = getTreatmentNotes().find((t) => t.appointmentId === appointmentId);
    if (existingNote) {
      updateRecord('treatmentNotes', existingNote.id, { content: data.treatmentContent.trim() });
    } else {
      addTreatmentNote({
        patientName,
        doctorName,
        appointmentId,
        content: data.treatmentContent.trim(),
      });
    }
  }

  getLabReports()
    .filter((l) => l.appointmentId === appointmentId && l.status === 'Ordered')
    .forEach((l) => removeClinicalRecord('labReports', l.id));

  data.labTests.forEach((testName) => {
    addLabReport({
      patientName,
      doctorName,
      appointmentId,
      testName,
      priority: data.labPriority,
      notes: data.labNotes.trim() || undefined,
    });
  });
}

export function getBillingStats(): BillingStats {
  const invoices = getAllInvoices();
  const payments = getAllPayments();
  const sales = getAllPharmacySales();

  const totalInvoiced = invoices.reduce((sum, i) => sum + i.total, 0);
  const outstanding = invoices.reduce((sum, i) => {
    const paid = getInvoicePaidAmount(i.id);
    return sum + Math.max(0, i.total - paid);
  }, 0);
  const paidCount = invoices.filter((i) => resolveInvoiceStatus(i) === 'Paid').length;
  const openCount = invoices.filter(
    (i) => resolveInvoiceStatus(i) === 'Pending' || resolveInvoiceStatus(i) === 'Partially Paid',
  ).length;
  const paymentTotal = payments.reduce((sum, p) => sum + p.amount, 0);

  const today = new Date().toISOString().slice(0, 10);
  const pharmacyToday = sales
    .filter((s) => s.date === today && s.status === 'Completed')
    .reduce((sum, s) => sum + s.amount, 0);

  return { totalInvoiced, outstanding, paidCount, openCount, paymentTotal, pharmacyToday };
}
