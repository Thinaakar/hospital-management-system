import type {
  ConsultationRecord,
  DiagnosisRecord,
  LabReportRecord,
  MedicalHistoryRecord,
  MedicineInventory,
  PrescriptionRecord,
  SupplierRecord,
  TreatmentNote,
} from '@/lib/types';

const STORAGE_KEY = 'medixa-clinical-records';

export type RecordCollection =
  | 'consultations'
  | 'diagnoses'
  | 'treatmentNotes'
  | 'medicalHistory'
  | 'prescriptions'
  | 'labReports'
  | 'inventory'
  | 'suppliers';

interface ClinicalData {
  consultations: ConsultationRecord[];
  diagnoses: DiagnosisRecord[];
  treatmentNotes: TreatmentNote[];
  medicalHistory: MedicalHistoryRecord[];
  prescriptions: PrescriptionRecord[];
  labReports: LabReportRecord[];
  inventory: MedicineInventory[];
  suppliers: SupplierRecord[];
}

const empty: ClinicalData = {
  consultations: [],
  diagnoses: [],
  treatmentNotes: [],
  medicalHistory: [],
  prescriptions: [],
  labReports: [],
  inventory: [],
  suppliers: [],
};

function read(): ClinicalData {
  if (typeof window === 'undefined') return { ...empty };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...empty, ...(JSON.parse(raw) as Partial<ClinicalData>) } : { ...empty };
  } catch {
    return { ...empty };
  }
}

function write(data: ClinicalData): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getRecords<K extends RecordCollection>(key: K): ClinicalData[K] {
  return read()[key];
}

export function addRecord<K extends RecordCollection>(
  key: K,
  record: ClinicalData[K][number],
): ClinicalData[K][number] {
  const data = read();
  const list = [record, ...data[key]] as ClinicalData[K];
  data[key] = list;
  write(data);
  return record;
}

export function deleteRecord<K extends RecordCollection>(key: K, id: string): void {
  const data = read();
  data[key] = data[key].filter((r) => r.id !== id) as ClinicalData[K];
  write(data);
}

export function updateRecord<K extends RecordCollection>(
  key: K,
  id: string,
  patch: Partial<ClinicalData[K][number]>,
): ClinicalData[K][number] | null {
  const data = read();
  const index = data[key].findIndex((r) => r.id === id);
  if (index === -1) return null;
  data[key][index] = { ...data[key][index], ...patch } as ClinicalData[K][number];
  write(data);
  return data[key][index];
}

export function nextId(prefix: string, existing: { id: string }[]): string {
  const nums = existing
    .map((r) => parseInt(r.id.replace(/\D/g, ''), 10))
    .filter((n) => !Number.isNaN(n));
  const next = nums.length ? Math.max(...nums) + 1 : 1;
  return `${prefix}-${String(next).padStart(3, '0')}`;
}
