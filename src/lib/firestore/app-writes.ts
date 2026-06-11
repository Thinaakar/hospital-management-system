import { FieldValue } from 'firebase-admin/firestore';
import { getAdminFirestore } from '@/lib/firebase/admin';
import { appCollection } from '@/lib/firebase/collections';
import type { ClinicalEncounterForm, DbUser } from '@/lib/data/db-types';
import {
  findDoctorByName,
  findPatientByName,
  getAppointment,
  getDoctor,
  getDoctorByEmail,
  getInvoiceByAppointmentId,
  getInvoiceDisplayStatus,
  getInvoicePaidAmount,
  getPrescription,
  isDoctorEmailTaken,
  isPatientEmailTaken,
  listAppointments,
  listConsultations,
  listDiagnoses,
  listDoctors,
  listInvoices,
  listLabReports,
  listMedicalHistory,
  listPatients,
  listPayments,
  listPharmacySales,
  listPrescriptions,
  listSuppliers,
  listTreatmentNotes,
  listInventory,
  getAppState,
} from '@/lib/firestore/app-data';
import type {
  Appointment,
  AppointmentStatus,
  ConsultationRecord,
  DiagnosisRecord,
  Doctor,
  Invoice,
  InvoiceItem,
  LabReportRecord,
  MedicalHistoryRecord,
  MedicineInventory,
  Patient,
  PaymentRecord,
  PharmacySale,
  PrescriptionRecord,
  SupplierRecord,
  TreatmentNote,
} from '@/lib/types';
import type { StoredRoleRecord } from '@/lib/data/db-types';

function col(name: string) {
  return appCollection(getAdminFirestore(), name);
}

function withoutUndefined<T extends Record<string, unknown>>(data: T): T {
  return Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined)) as T;
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function nextSequentialId(prefix: string, existing: { id: string }[], pad = 3): string {
  const nums = existing
    .map((r) => r.id.match(new RegExp(`^${prefix}-(\\d+)$`)))
    .filter(Boolean)
    .map((m) => parseInt(m![1], 10));
  const next = (nums.length ? Math.max(...nums) : 0) + 1;
  return `${prefix}-${String(next).padStart(pad, '0')}`;
}

async function nextPatientId(): Promise<string> {
  return nextSequentialId('PAT', await listPatients());
}

async function nextDoctorId(): Promise<string> {
  return nextSequentialId('DOC', await listDoctors());
}

async function nextAppointmentId(): Promise<string> {
  return nextSequentialId('APT', await listAppointments());
}

async function nextUserId(): Promise<string> {
  const snap = await col('users').get();
  const existing = snap.docs.map((d) => ({ id: d.id }));
  return nextSequentialId('USR', existing);
}

async function nextConsultationId(): Promise<string> {
  return nextSequentialId('CON', await listConsultations());
}

async function nextDiagnosisId(): Promise<string> {
  return nextSequentialId('DIA', await listDiagnoses());
}

async function nextTreatmentNoteId(): Promise<string> {
  return nextSequentialId('TRT', await listTreatmentNotes());
}

async function nextMedicalHistoryId(): Promise<string> {
  return nextSequentialId('HIS', await listMedicalHistory());
}

async function nextPrescriptionId(): Promise<string> {
  return nextSequentialId('RX', await listPrescriptions());
}

async function nextLabReportId(): Promise<string> {
  return nextSequentialId('LAB', await listLabReports());
}

async function nextMedicineId(): Promise<string> {
  return nextSequentialId('MED', await listInventory());
}

async function nextSupplierId(): Promise<string> {
  return nextSequentialId('SUP', await listSuppliers());
}

async function nextInvoiceId(): Promise<string> {
  const year = new Date().getFullYear();
  const invoices = await listInvoices();
  const existing = invoices.filter((i) => i.id.startsWith(`INV-${year}-`));
  const seq = existing.length + 1;
  return `INV-${year}-${String(seq).padStart(3, '0')}`;
}

async function nextPaymentId(): Promise<string> {
  const payments = await listPayments();
  const seq = payments.length + 1;
  return `TXN-${9000 + seq}`;
}

async function nextSaleId(): Promise<string> {
  const sales = await listPharmacySales();
  const seq = sales.length + 1;
  return `SAL-${String(seq).padStart(3, '0')}`;
}

async function resolveInvoiceStatus(invoice: Invoice): Promise<Invoice['status']> {
  const paid = await getInvoicePaidAmount(invoice.id);
  if (paid <= 0) return invoice.status === 'Cancelled' ? 'Cancelled' : 'Pending';
  if (paid >= invoice.total) return 'Paid';
  return 'Partially Paid';
}

async function syncInvoiceStatus(invoiceId: string): Promise<void> {
  const snap = await col('invoices').doc(invoiceId).get();
  if (!snap.exists) return;
  const invoice = { id: snap.id, ...snap.data() } as Invoice;
  const nextStatus = await resolveInvoiceStatus(invoice);
  if (nextStatus !== invoice.status) {
    await col('invoices').doc(invoiceId).set({ status: nextStatus }, { merge: true });
  }
}

// ── Seed ──────────────────────────────────────────────────────

export async function seedDocument(
  tableKey: string,
  id: string,
  data: Record<string, unknown>,
): Promise<void> {
  await col(tableKey).doc(id).set(withoutUndefined({ ...data, updatedAt: FieldValue.serverTimestamp() }), {
    merge: true,
  });
}

// ── Users ─────────────────────────────────────────────────────

export async function createUser(input: DbUser): Promise<DbUser> {
  await col('users').doc(input.id).set(
    withoutUndefined({
      ...input,
      email: input.email.toLowerCase(),
      createdAt: input.createdAt ?? new Date().toISOString(),
      updatedAt: FieldValue.serverTimestamp(),
    }),
  );
  if (input.role === 'Doctor') {
    await syncDoctorProfileFromUser(input);
  }
  return input;
}

export async function updateUser(id: string, patch: Partial<DbUser>): Promise<DbUser | null> {
  const ref = col('users').doc(id);
  const doc = await ref.get();
  if (!doc.exists) return null;
  const payload = withoutUndefined({
    ...patch,
    ...(patch.email ? { email: patch.email.toLowerCase() } : {}),
    updatedAt: FieldValue.serverTimestamp(),
  });
  await ref.set(payload, { merge: true });
  const updated = await ref.get();
  const data = { id: updated.id, ...updated.data() } as DbUser;
  if (data.role === 'Doctor') {
    await syncDoctorProfileFromUser(data);
  }
  return data;
}

export async function deleteUser(id: string): Promise<boolean> {
  const ref = col('users').doc(id);
  const doc = await ref.get();
  if (!doc.exists) return false;
  await ref.delete();
  return true;
}

async function syncDoctorProfileFromUser(user: Pick<DbUser, 'name' | 'email' | 'department'>): Promise<void> {
  const existing = await getDoctorByEmail(user.email);
  if (existing) return;
  await createDoctor({
    name: user.name,
    email: user.email,
    specialization: 'General Practice',
    department: user.department || 'General',
    status: 'Available',
  });
}

// ── Patients ──────────────────────────────────────────────────

export async function createPatient(input: {
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: Patient['gender'];
  bloodGroup: string;
  address: string;
  department: string;
  assignedDoctor: string;
  status: Patient['status'];
}): Promise<Patient> {
  if (await isPatientEmailTaken(input.email)) {
    throw new Error('A patient with this email already exists.');
  }
  const existing = await listPatients();
  const id = await nextPatientId();
  const num = existing.length + 1;
  const patient: Patient = {
    id,
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    phone: input.phone.trim(),
    dateOfBirth: input.dateOfBirth,
    gender: input.gender,
    bloodGroup: input.bloodGroup,
    address: input.address.trim(),
    status: input.status,
    admissionDate: today(),
    department: input.department,
    assignedDoctor: input.assignedDoctor,
    medicalRecordNumber: `MRN-${String(num).padStart(3, '0')}`,
    emergencyContact: { name: '—', relation: '—', phone: '—' },
    allergies: [],
    conditions: [],
  };
  await col('patients').doc(id).set(withoutUndefined(patient as unknown as Record<string, unknown>));
  return patient;
}

export async function updatePatient(id: string, patch: Partial<Patient>): Promise<Patient | null> {
  const ref = col('patients').doc(id);
  const doc = await ref.get();
  if (!doc.exists) return null;
  await ref.set(withoutUndefined(patch as Record<string, unknown>), { merge: true });
  const updated = await ref.get();
  return { id: updated.id, ...updated.data() } as Patient;
}

// ── Doctors ───────────────────────────────────────────────────

export async function createDoctor(input: {
  name: string;
  email?: string;
  phone?: string;
  specialization: string;
  department: string;
  experience?: number;
  qualification?: string;
  consultationFee?: number;
  status?: Doctor['status'];
}): Promise<Doctor> {
  const email = input.email?.trim().toLowerCase() ?? `${input.name.replace(/\s+/g, '.').toLowerCase()}@medixa.com`;
  if (await isDoctorEmailTaken(email)) {
    throw new Error('A doctor with this email already exists.');
  }
  const id = await nextDoctorId();
  const doctor: Doctor = {
    id,
    name: input.name.trim(),
    email,
    phone: input.phone?.trim() ?? '+91 00000 00000',
    specialization: input.specialization,
    department: input.department,
    status: input.status ?? 'Available',
    experience: input.experience ?? 5,
    qualification: input.qualification ?? 'MBBS',
    rating: 4.5,
    totalPatients: 0,
    joinDate: today(),
    consultationFee: input.consultationFee ?? 500,
    schedule: [],
  };
  await col('doctors').doc(id).set(withoutUndefined(doctor as unknown as Record<string, unknown>));
  return doctor;
}

export async function updateDoctor(id: string, patch: Partial<Doctor>): Promise<Doctor | null> {
  const ref = col('doctors').doc(id);
  const doc = await ref.get();
  if (!doc.exists) return null;
  await ref.set(withoutUndefined(patch as Record<string, unknown>), { merge: true });
  const updated = await ref.get();
  return { id: updated.id, ...updated.data() } as Doctor;
}

// ── Appointments ──────────────────────────────────────────────

export async function createAppointment(input: {
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  time: string;
  duration: number | string;
  type: string;
  priority: string;
  notes?: string;
}): Promise<Appointment> {
  const id = await nextAppointmentId();
  const appointment: Appointment = {
    id,
    patientId: input.patientId,
    patientName: input.patientName.trim(),
    doctorId: input.doctorId,
    doctorName: input.doctorName.trim(),
    department: input.department,
    date: input.date,
    time: input.time,
    duration: typeof input.duration === 'string' ? parseInt(input.duration, 10) || 30 : input.duration,
    type: input.type as Appointment['type'],
    status: 'Scheduled',
    notes: input.notes?.trim(),
    priority: input.priority as Appointment['priority'],
  };
  await col('appointments').doc(id).set(withoutUndefined(appointment as unknown as Record<string, unknown>));
  return appointment;
}

export async function updateAppointment(
  id: string,
  patch: Partial<Appointment>,
): Promise<Appointment | null> {
  const ref = col('appointments').doc(id);
  const doc = await ref.get();
  if (!doc.exists) return null;
  await ref.set(withoutUndefined(patch as Record<string, unknown>), { merge: true });
  const updated = await ref.get();
  return { id: updated.id, ...updated.data() } as Appointment;
}

export async function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus,
): Promise<Appointment | null> {
  return updateAppointment(id, { status });
}

export async function checkInAppointment(appointmentId: string): Promise<Appointment | null> {
  const apt = await getAppointment(appointmentId);
  if (!apt || apt.status !== 'Scheduled') return null;
  return updateAppointmentStatus(appointmentId, 'Confirmed');
}

export async function startVisitFromAppointment(appointmentId: string): Promise<ConsultationRecord | null> {
  const apt = await getAppointment(appointmentId);
  if (!apt) return null;
  if (apt.status === 'Completed' || apt.status === 'Cancelled' || apt.status === 'No Show') {
    return null;
  }

  await updateAppointmentStatus(appointmentId, 'In Progress');

  const consultations = await listConsultations();
  const existing = consultations.find((c) => c.appointmentId === appointmentId);
  if (existing) return existing;

  return createConsultation({
    patientName: apt.patientName,
    doctorName: apt.doctorName,
    chiefComplaint: apt.notes?.trim() || `${apt.type} visit — ${apt.department}`,
    notes: `Linked to appointment ${appointmentId}`,
    appointmentId,
    status: 'In Progress',
  });
}

export async function completeVisit(appointmentId: string): Promise<Appointment | null> {
  const apt = await getAppointment(appointmentId);
  if (!apt || apt.status !== 'In Progress') return null;
  await updateAppointmentStatus(appointmentId, 'Completed');
  await completeConsultationForAppointment(appointmentId);
  return getAppointment(appointmentId);
}

// ── Clinical writes ───────────────────────────────────────────

export async function createConsultation(input: {
  patientName: string;
  doctorName: string;
  chiefComplaint: string;
  notes?: string;
  appointmentId?: string;
  status?: ConsultationRecord['status'];
}): Promise<ConsultationRecord> {
  const patient = await findPatientByName(input.patientName);
  const id = await nextConsultationId();
  const record: ConsultationRecord = {
    id,
    patientName: input.patientName,
    patientId: patient?.id,
    appointmentId: input.appointmentId,
    doctorName: input.doctorName,
    date: today(),
    chiefComplaint: input.chiefComplaint,
    notes: input.notes,
    status: input.status ?? 'Completed',
  };
  await col('consultations').doc(id).set(withoutUndefined(record as unknown as Record<string, unknown>));
  return record;
}

export async function updateConsultation(
  id: string,
  patch: Partial<ConsultationRecord>,
): Promise<ConsultationRecord | null> {
  const ref = col('consultations').doc(id);
  const doc = await ref.get();
  if (!doc.exists) return null;
  await ref.set(withoutUndefined(patch as Record<string, unknown>), { merge: true });
  const updated = await ref.get();
  return { id: updated.id, ...updated.data() } as ConsultationRecord;
}

export async function completeConsultationForAppointment(appointmentId: string): Promise<void> {
  const consultations = await listConsultations();
  const consultation = consultations.find((c) => c.appointmentId === appointmentId);
  if (consultation && consultation.status !== 'Completed') {
    await updateConsultation(consultation.id, { status: 'Completed' });
  }
}

export async function createDiagnosis(input: {
  patientName: string;
  doctorName: string;
  code: string;
  diagnosis: string;
  category: string;
  notes?: string;
  appointmentId?: string;
}): Promise<DiagnosisRecord> {
  const patient = await findPatientByName(input.patientName);
  const id = await nextDiagnosisId();
  const record: DiagnosisRecord = {
    id,
    patientName: input.patientName,
    patientId: patient?.id,
    appointmentId: input.appointmentId,
    doctorName: input.doctorName,
    date: today(),
    code: input.code,
    diagnosis: input.diagnosis,
    category: input.category,
    notes: input.notes,
  };
  await col('diagnoses').doc(id).set(withoutUndefined(record as unknown as Record<string, unknown>));
  return record;
}

export async function createTreatmentNote(input: {
  patientName: string;
  doctorName: string;
  content: string;
  appointmentId?: string;
}): Promise<TreatmentNote> {
  const patient = await findPatientByName(input.patientName);
  const id = await nextTreatmentNoteId();
  const record: TreatmentNote = {
    id,
    patientName: input.patientName,
    patientId: patient?.id,
    appointmentId: input.appointmentId,
    doctorName: input.doctorName,
    date: today(),
    content: input.content,
  };
  await col('treatment_notes').doc(id).set(withoutUndefined(record as unknown as Record<string, unknown>));
  return record;
}

export async function updateTreatmentNote(
  id: string,
  patch: Partial<TreatmentNote>,
): Promise<TreatmentNote | null> {
  const ref = col('treatment_notes').doc(id);
  const doc = await ref.get();
  if (!doc.exists) return null;
  await ref.set(withoutUndefined(patch as Record<string, unknown>), { merge: true });
  const updated = await ref.get();
  return { id: updated.id, ...updated.data() } as TreatmentNote;
}

export async function createMedicalHistory(input: {
  patientName: string;
  condition: string;
  category: string;
  year?: string;
  notes?: string;
}): Promise<MedicalHistoryRecord> {
  const patient = await findPatientByName(input.patientName);
  const id = await nextMedicalHistoryId();
  const record: MedicalHistoryRecord = {
    id,
    patientName: input.patientName,
    patientId: patient?.id,
    date: today(),
    condition: input.condition,
    category: input.category,
    year: input.year,
    notes: input.notes,
  };
  await col('medical_history').doc(id).set(withoutUndefined(record as unknown as Record<string, unknown>));
  return record;
}

export async function createPrescription(input: {
  patientName: string;
  doctorName: string;
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  notes?: string;
  appointmentId?: string;
}): Promise<PrescriptionRecord> {
  const patient = await findPatientByName(input.patientName);
  const id = await nextPrescriptionId();
  const record: PrescriptionRecord = {
    id,
    patientName: input.patientName,
    patientId: patient?.id,
    appointmentId: input.appointmentId,
    doctorName: input.doctorName,
    date: today(),
    medication: input.medication,
    dosage: input.dosage,
    frequency: input.frequency,
    duration: input.duration,
    notes: input.notes,
    dispensed: false,
  };
  await col('prescriptions').doc(id).set(withoutUndefined(record as unknown as Record<string, unknown>));
  return record;
}

export async function updatePrescriptionDispensed(prescriptionId: string): Promise<void> {
  await col('prescriptions').doc(prescriptionId).set({ dispensed: true }, { merge: true });
}

export async function createLabReport(input: {
  patientName: string;
  doctorName: string;
  testName: string;
  priority: string;
  notes?: string;
  appointmentId?: string;
}): Promise<LabReportRecord> {
  const patient = await findPatientByName(input.patientName);
  const id = await nextLabReportId();
  const record: LabReportRecord = {
    id,
    patientName: input.patientName,
    patientId: patient?.id,
    appointmentId: input.appointmentId,
    doctorName: input.doctorName,
    date: today(),
    testName: input.testName,
    priority: input.priority,
    status: 'Ordered',
    notes: input.notes,
  };
  await col('lab_reports').doc(id).set(withoutUndefined(record as unknown as Record<string, unknown>));
  return record;
}

export async function deleteClinicalRecord(
  table: 'consultations' | 'diagnoses' | 'treatment_notes' | 'medical_history' | 'prescriptions' | 'lab_reports',
  id: string,
): Promise<boolean> {
  const ref = col(table).doc(id);
  const doc = await ref.get();
  if (!doc.exists) return false;
  await ref.delete();
  return true;
}

export async function saveClinicalEncounter(
  appointmentId: string,
  data: ClinicalEncounterForm,
): Promise<void> {
  const apt = await getAppointment(appointmentId);
  if (!apt) throw new Error('Appointment not found');
  if (apt.status === 'Completed' || apt.status === 'Cancelled' || apt.status === 'No Show') {
    throw new Error('This visit is already closed');
  }
  if (!data.chiefComplaint.trim()) {
    throw new Error('Chief complaint is required');
  }

  const { patientName, doctorName } = apt;
  const consultations = await listConsultations();
  const existingCon = consultations.find((c) => c.appointmentId === appointmentId);

  if (existingCon) {
    await updateConsultation(existingCon.id, {
      chiefComplaint: data.chiefComplaint.trim(),
      notes: data.consultationNotes.trim() || undefined,
    });
  } else {
    await createConsultation({
      patientName,
      doctorName,
      chiefComplaint: data.chiefComplaint.trim(),
      notes: data.consultationNotes.trim() || undefined,
      appointmentId,
      status: apt.status === 'In Progress' ? 'In Progress' : 'Scheduled',
    });
  }

  if (data.treatmentContent.trim()) {
    const notes = await listTreatmentNotes();
    const existingNote = notes.find((t) => t.appointmentId === appointmentId);
    if (existingNote) {
      await updateTreatmentNote(existingNote.id, { content: data.treatmentContent.trim() });
    } else {
      await createTreatmentNote({
        patientName,
        doctorName,
        appointmentId,
        content: data.treatmentContent.trim(),
      });
    }
  }

  const labs = await listLabReports();
  const orderedLabs = labs.filter((l) => l.appointmentId === appointmentId && l.status === 'Ordered');
  for (const lab of orderedLabs) {
    await deleteClinicalRecord('lab_reports', lab.id);
  }

  for (const testName of data.labTests) {
    await createLabReport({
      patientName,
      doctorName,
      appointmentId,
      testName,
      priority: data.labPriority,
      notes: data.labNotes.trim() || undefined,
    });
  }
}

// ── Pharmacy ──────────────────────────────────────────────────

export async function createMedicine(input: {
  name: string;
  category: string;
  stock: number;
  minStock: number;
  unit: string;
  price: number;
}): Promise<MedicineInventory> {
  const id = await nextMedicineId();
  const record: MedicineInventory = { id, ...input };
  await col('inventory').doc(id).set(withoutUndefined(record as unknown as Record<string, unknown>));
  return record;
}

export async function createSupplier(input: {
  name: string;
  contact: string;
  phone: string;
  email?: string;
  address?: string;
}): Promise<SupplierRecord> {
  const id = await nextSupplierId();
  const record: SupplierRecord = { id, ...input };
  await col('suppliers').doc(id).set(withoutUndefined(record as unknown as Record<string, unknown>));
  return record;
}

export async function createPharmacySale(input: {
  customer: string;
  medication: string;
  quantity: number;
  amount: number;
  date?: string;
  payment?: PharmacySale['payment'];
  status?: PharmacySale['status'];
  prescriptionId?: string;
  appointmentId?: string;
}): Promise<PharmacySale> {
  const patient = await findPatientByName(input.customer);
  const id = await nextSaleId();
  const sale: PharmacySale = {
    id,
    customer: input.customer.trim(),
    patientId: patient?.id,
    prescriptionId: input.prescriptionId,
    appointmentId: input.appointmentId,
    items: `${input.medication.trim()} x${input.quantity}`,
    amount: input.amount,
    date: input.date?.slice(0, 10) || today(),
    payment: input.payment ?? 'Cash',
    status: input.status ?? 'Completed',
  };
  await col('pharmacy_sales').doc(id).set(withoutUndefined(sale as unknown as Record<string, unknown>));
  return sale;
}

export async function dispensePrescription(prescriptionId: string): Promise<PharmacySale | null> {
  const rx = await getPrescription(prescriptionId);
  if (!rx || rx.dispensed) return null;
  const qty = 10;
  const amount = qty * 5;
  const sale = await createPharmacySale({
    customer: rx.patientName,
    medication: rx.medication,
    quantity: qty,
    amount,
    prescriptionId: rx.id,
    appointmentId: rx.appointmentId,
  });
  await updatePrescriptionDispensed(prescriptionId);
  return sale;
}

// ── Billing ───────────────────────────────────────────────────

export async function createInvoice(input: {
  patientName: string;
  doctorName?: string;
  amount: number;
  description: string;
  source?: string;
  appointmentId?: string;
}): Promise<Invoice> {
  const patient = await findPatientByName(input.patientName);
  const doctor = input.doctorName ? await findDoctorByName(input.doctorName) : null;

  let amount = input.amount;
  if ((!amount || amount <= 0) && doctor) {
    const fullDoctor = doctor.id ? await getDoctor(doctor.id) : null;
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

  const due = new Date();
  due.setDate(due.getDate() + 30);
  const id = await nextInvoiceId();

  const invoice: Invoice = {
    id,
    patientId: patient?.id ?? `P${Date.now()}`,
    patientName: input.patientName.trim(),
    appointmentId: input.appointmentId,
    date: today(),
    dueDate: due.toISOString().slice(0, 10),
    items: [item],
    subtotal: amount,
    tax: 0,
    discount: 0,
    total: amount,
    status: 'Pending',
  };

  await col('invoices').doc(id).set(withoutUndefined(invoice as unknown as Record<string, unknown>));
  return invoice;
}

export async function createInvoiceFromAppointment(appointmentId: string): Promise<Invoice | null> {
  const appointment = await getAppointment(appointmentId);
  if (!appointment) return null;
  if (appointment.status !== 'Completed') {
    throw new Error('Complete the visit before generating an invoice.');
  }

  const existing = await getInvoiceByAppointmentId(appointmentId);
  if (existing) return existing;

  const doctor = await getDoctor(appointment.doctorId);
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

export async function createPayment(input: {
  patientName: string;
  amount: number;
  method: PaymentRecord['method'];
  invoiceId?: string;
  date?: string;
  status?: PaymentRecord['status'];
  notes?: string;
}): Promise<PaymentRecord> {
  const patient = await findPatientByName(input.patientName);
  const id = await nextPaymentId();

  const payment: PaymentRecord = {
    id,
    patientId: patient?.id,
    patientName: input.patientName.trim(),
    invoiceId: input.invoiceId,
    amount: input.amount,
    method: input.method,
    date: input.date?.slice(0, 10) || today(),
    status: input.status ?? 'Completed',
    notes: input.notes?.trim(),
  };

  await col('payments').doc(id).set(withoutUndefined(payment as unknown as Record<string, unknown>));

  if (input.invoiceId) {
    await syncInvoiceStatus(input.invoiceId);
  }

  return payment;
}

// ── Roles / app state ─────────────────────────────────────────

export async function updateAppState(patch: Partial<{ roles: StoredRoleRecord[]; settings: Record<string, unknown> }>) {
  const current = await getAppState();
  const next = {
    roles: patch.roles ?? current.roles,
    settings: patch.settings ?? current.settings,
    updatedAt: FieldValue.serverTimestamp(),
  };
  await col('app_state').doc('default').set(next, { merge: true });
  return { roles: next.roles, settings: next.settings };
}

export async function createRole(input: {
  name: string;
  description: string;
  permissionIds?: string[];
}): Promise<StoredRoleRecord> {
  const state = await getAppState();
  const normalized = input.name.trim();
  if (state.roles.some((r) => r.name.toLowerCase() === normalized.toLowerCase())) {
    throw new Error('A role with this name already exists.');
  }
  const id = `ROL-${String(state.roles.length + 1).padStart(3, '0')}`;
  const role: StoredRoleRecord = {
    id,
    name: normalized,
    description: input.description.trim(),
    permissionIds: input.permissionIds ?? [],
    isSystem: false,
    usersCount: 0,
    createdAt: today(),
  };
  await updateAppState({ roles: [...state.roles, role] });
  return role;
}

export async function updateRolePermissions(
  roleId: string,
  permissionIds: string[],
): Promise<StoredRoleRecord | null> {
  const state = await getAppState();
  const index = state.roles.findIndex((r) => r.id === roleId);
  if (index === -1) return null;
  const updated = { ...state.roles[index], permissionIds };
  const roles = [...state.roles];
  roles[index] = updated;
  await updateAppState({ roles });
  return updated;
}

export async function deleteRole(roleId: string): Promise<boolean> {
  const state = await getAppState();
  const role = state.roles.find((r) => r.id === roleId);
  if (!role || role.isSystem) return false;
  await updateAppState({ roles: state.roles.filter((r) => r.id !== roleId) });
  return true;
}

export async function updateSettings(patch: Record<string, unknown>) {
  const state = await getAppState();
  const settings = { ...state.settings, ...patch };
  await updateAppState({ settings });
  return settings;
}

export { nextUserId };
