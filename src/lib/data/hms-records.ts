/**
 * Clinical & pharmacy records API — seed data + localStorage.
 */

import {
  addRecord,
  deleteRecord,
  getRecords,
  nextId,
  updateRecord,
  type RecordCollection,
} from '@/lib/forms/clinical-store';
import {
  seedConsultations,
  seedDiagnoses,
  seedInventory,
  seedLabReports,
  seedMedicalHistory,
  seedPrescriptions,
  seedSuppliers,
  seedTreatmentNotes,
} from '@/lib/mock-data';
import type {
  ConsultationRecord,
  DiagnosisRecord,
  LabReportRecord,
  MedicalHistoryRecord,
  MedicineInventory,
  PrescriptionRecord,
  SupplierRecord,
  TimelineEvent,
  PatientVisitSummary,
  TreatmentNote,
} from '@/lib/types';
import { findPatientByName } from './hms-data';

type SeedMap = {
  consultations: ConsultationRecord[];
  diagnoses: DiagnosisRecord[];
  treatmentNotes: TreatmentNote[];
  medicalHistory: MedicalHistoryRecord[];
  prescriptions: PrescriptionRecord[];
  labReports: LabReportRecord[];
  inventory: MedicineInventory[];
  suppliers: SupplierRecord[];
};

const SEEDS: SeedMap = {
  consultations: seedConsultations,
  diagnoses: seedDiagnoses,
  treatmentNotes: seedTreatmentNotes,
  medicalHistory: seedMedicalHistory,
  prescriptions: seedPrescriptions,
  labReports: seedLabReports,
  inventory: seedInventory,
  suppliers: seedSuppliers,
};

function merge<K extends RecordCollection>(key: K): SeedMap[K] {
  if (typeof window === 'undefined') return SEEDS[key];
  const stored = getRecords(key) as SeedMap[K];
  const storedIds = new Set(stored.map((r) => r.id));
  const seed = SEEDS[key].filter((r) => !storedIds.has(r.id));
  return [...stored, ...seed] as SeedMap[K];
}

export function getConsultations() {
  const list = merge('consultations');
  if (typeof window === 'undefined') return list;
  const today = new Date().toISOString().slice(0, 10);
  return list.map((c) =>
    c.id === 'CON-002' || c.appointmentId === 'APT-002' ? { ...c, date: today } : c,
  );
}
export function getDiagnoses() {
  return merge('diagnoses');
}
export function getTreatmentNotes() {
  return merge('treatmentNotes');
}
export function getMedicalHistory() {
  return merge('medicalHistory');
}
export function getPrescriptions() {
  return merge('prescriptions');
}
export function getLabReports() {
  return merge('labReports');
}
export function getInventory() {
  return merge('inventory');
}
export function getSuppliers() {
  return merge('suppliers');
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

export function addConsultation(input: {
  patientName: string;
  doctorName: string;
  chiefComplaint: string;
  notes?: string;
  appointmentId?: string;
  status?: ConsultationRecord['status'];
}): ConsultationRecord {
  const patient = findPatientByName(input.patientName);
  const all = getConsultations();
  return addRecord('consultations', {
    id: nextId('CON', all),
    patientName: input.patientName,
    patientId: patient?.id,
    appointmentId: input.appointmentId,
    doctorName: input.doctorName,
    date: today(),
    chiefComplaint: input.chiefComplaint,
    notes: input.notes,
    status: input.status ?? 'Completed',
  });
}

export function completeConsultationForAppointment(appointmentId: string): void {
  const consultation = getConsultations().find((c) => c.appointmentId === appointmentId);
  if (consultation && consultation.status !== 'Completed') {
    updateRecord('consultations', consultation.id, { status: 'Completed' });
  }
}

export function addDiagnosis(input: {
  patientName: string;
  doctorName: string;
  code: string;
  diagnosis: string;
  category: string;
  notes?: string;
  appointmentId?: string;
}): DiagnosisRecord {
  const patient = findPatientByName(input.patientName);
  const all = getDiagnoses();
  return addRecord('diagnoses', {
    id: nextId('DIA', all),
    patientName: input.patientName,
    patientId: patient?.id,
    appointmentId: input.appointmentId,
    doctorName: input.doctorName,
    date: today(),
    code: input.code,
    diagnosis: input.diagnosis,
    category: input.category,
    notes: input.notes,
  });
}

export function addTreatmentNote(input: {
  patientName: string;
  doctorName: string;
  content: string;
  appointmentId?: string;
}): TreatmentNote {
  const patient = findPatientByName(input.patientName);
  const all = getTreatmentNotes();
  return addRecord('treatmentNotes', {
    id: nextId('TRT', all),
    patientName: input.patientName,
    patientId: patient?.id,
    appointmentId: input.appointmentId,
    doctorName: input.doctorName,
    date: today(),
    content: input.content,
  });
}

export function addMedicalHistory(input: {
  patientName: string;
  condition: string;
  category: string;
  year?: string;
  notes?: string;
}): MedicalHistoryRecord {
  const patient = findPatientByName(input.patientName);
  const all = getMedicalHistory();
  return addRecord('medicalHistory', {
    id: nextId('HIS', all),
    patientName: input.patientName,
    patientId: patient?.id,
    date: today(),
    condition: input.condition,
    category: input.category,
    year: input.year,
    notes: input.notes,
  });
}

export function addPrescription(input: {
  patientName: string;
  doctorName: string;
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  notes?: string;
  appointmentId?: string;
}): PrescriptionRecord {
  const patient = findPatientByName(input.patientName);
  const all = getPrescriptions();
  return addRecord('prescriptions', {
    id: nextId('RX', all),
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
  });
}

function upsertPrescription(
  prescriptionId: string,
  patch: Partial<PrescriptionRecord>,
): PrescriptionRecord | null {
  const rx = getPrescriptions().find((p) => p.id === prescriptionId);
  if (!rx) return null;

  const stored = getRecords('prescriptions');
  if (stored.some((p) => p.id === prescriptionId)) {
    return updateRecord('prescriptions', prescriptionId, patch);
  }

  const record = { ...rx, ...patch };
  addRecord('prescriptions', record);
  return record;
}

export function markPrescriptionReceived(prescriptionId: string): PrescriptionRecord | null {
  const rx = getPrescriptions().find((p) => p.id === prescriptionId);
  if (!rx || rx.dispensed) return null;
  if (rx.received) return rx;
  return upsertPrescription(prescriptionId, { received: true });
}

export function updatePrescriptionDispensed(prescriptionId: string): void {
  upsertPrescription(prescriptionId, { received: true, dispensed: true });
}

export function addLabReport(input: {
  patientName: string;
  doctorName: string;
  testName: string;
  priority: string;
  notes?: string;
  appointmentId?: string;
}): LabReportRecord {
  const patient = findPatientByName(input.patientName);
  const all = getLabReports();
  return addRecord('labReports', {
    id: nextId('LAB', all),
    patientName: input.patientName,
    patientId: patient?.id,
    appointmentId: input.appointmentId,
    doctorName: input.doctorName,
    date: today(),
    testName: input.testName,
    priority: input.priority,
    status: 'Ordered',
    notes: input.notes,
  });
}

export function addMedicine(input: {
  name: string;
  category: string;
  stock: number;
  minStock: number;
  unit: string;
  price: number;
}): MedicineInventory {
  const all = getInventory();
  return addRecord('inventory', {
    id: nextId('MED', all),
    name: input.name,
    category: input.category,
    stock: input.stock,
    minStock: input.minStock,
    unit: input.unit,
    price: input.price,
  });
}

export function addSupplier(input: {
  name: string;
  contact: string;
  phone: string;
  email?: string;
  address?: string;
}): SupplierRecord {
  const all = getSuppliers();
  return addRecord('suppliers', {
    id: nextId('SUP', all),
    name: input.name,
    contact: input.contact,
    phone: input.phone,
    email: input.email,
    address: input.address,
  });
}

export function removeClinicalRecord(key: RecordCollection, id: string): void {
  deleteRecord(key, id);
}

export function getStockStatus(item: MedicineInventory): 'In Stock' | 'Low Stock' | 'Critical' {
  if (item.stock <= item.minStock * 0.5) return 'Critical';
  if (item.stock <= item.minStock) return 'Low Stock';
  return 'In Stock';
}

export function getLowStockItems(): MedicineInventory[] {
  return getInventory().filter((i) => getStockStatus(i) !== 'In Stock');
}

export function getPatientTimeline(patientName?: string): TimelineEvent[] {
  const events: TimelineEvent[] = [];

  const push = (list: { id: string; patientName: string; patientId?: string; date: string }, type: string, title: string, description: string) => {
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

  getConsultations().forEach((r) => push(r, 'Consultation', 'Consultation', r.chiefComplaint));
  getDiagnoses().forEach((r) => push(r, 'Diagnosis', r.diagnosis, r.code));
  getTreatmentNotes().forEach((r) => push(r, 'Treatment', 'Treatment Note', r.content));
  getMedicalHistory().forEach((r) => push(r, 'History', r.condition, r.category));
  getPrescriptions().forEach((r) => push(r, 'Prescription', r.medication, `${r.dosage} — ${r.frequency}`));
  getLabReports().forEach((r) => push(r, 'Lab', r.testName, r.status));

  return events.sort((a, b) => b.date.localeCompare(a.date));
}

type VisitRecord = {
  patientName: string;
  patientId?: string;
  date: string;
  appointmentId?: string;
  doctorName?: string;
};

function visitKey(record: VisitRecord): string {
  return record.appointmentId ?? `${record.patientName}|${record.date}`;
}

function matchesPatientFilter(patientName: string | undefined, recordPatient: string): boolean {
  return !patientName || recordPatient === patientName;
}

export function getPatientVisitSummaries(patientName?: string): PatientVisitSummary[] {
  const buckets = new Map<string, PatientVisitSummary>();

  const ensureBucket = (record: VisitRecord): PatientVisitSummary => {
    const key = visitKey(record);
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = {
        id: key,
        appointmentId: record.appointmentId,
        patientName: record.patientName,
        patientId: record.patientId,
        date: record.date,
        doctorName: record.doctorName,
        consultations: [],
        diagnoses: [],
        treatmentNotes: [],
        prescriptions: [],
        labReports: [],
      };
      buckets.set(key, bucket);
    }
    if (!bucket.doctorName && record.doctorName) bucket.doctorName = record.doctorName;
    if (!bucket.appointmentId && record.appointmentId) bucket.appointmentId = record.appointmentId;
    if (!bucket.patientId && record.patientId) bucket.patientId = record.patientId;
    return bucket;
  };

  getConsultations().forEach((r) => {
    if (!matchesPatientFilter(patientName, r.patientName)) return;
    ensureBucket(r).consultations.push(r);
  });
  getDiagnoses().forEach((r) => {
    if (!matchesPatientFilter(patientName, r.patientName)) return;
    ensureBucket(r).diagnoses.push(r);
  });
  getTreatmentNotes().forEach((r) => {
    if (!matchesPatientFilter(patientName, r.patientName)) return;
    ensureBucket(r).treatmentNotes.push(r);
  });
  getPrescriptions().forEach((r) => {
    if (!matchesPatientFilter(patientName, r.patientName)) return;
    ensureBucket(r).prescriptions.push(r);
  });
  getLabReports().forEach((r) => {
    if (!matchesPatientFilter(patientName, r.patientName)) return;
    ensureBucket(r).labReports.push(r);
  });

  return [...buckets.values()].sort((a, b) => b.date.localeCompare(a.date));
}
