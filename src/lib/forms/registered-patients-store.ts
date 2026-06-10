import type { Patient } from '@/lib/types';

const STORAGE_KEY = 'medixa-registered-patients';

export function getRegisteredPatients(): Patient[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Patient[]) : [];
  } catch {
    return [];
  }
}

export function addRegisteredPatient(input: {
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
  const existing = getRegisteredPatients();
  const nextNum = existing.length + 4;

  const patient: Patient = {
    id: `PAT-${String(nextNum).padStart(3, '0')}`,
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    phone: input.phone.trim(),
    dateOfBirth: input.dateOfBirth,
    gender: input.gender as Patient['gender'],
    bloodGroup: input.bloodGroup,
    address: input.address.trim(),
    status: input.status as Patient['status'],
    admissionDate: new Date().toISOString().slice(0, 10),
    department: input.department,
    assignedDoctor: input.assignedDoctor,
    medicalRecordNumber: `MRN-${String(nextNum).padStart(3, '0')}`,
    emergencyContact: {
      name: '—',
      relation: '—',
      phone: '—',
    },
    allergies: [],
    conditions: [],
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, patient]));
  return patient;
}

export function isEmailTaken(email: string, mockEmails: string[]): boolean {
  const normalized = email.trim().toLowerCase();
  if (mockEmails.some((e) => e.toLowerCase() === normalized)) return true;
  return getRegisteredPatients().some((p) => p.email.toLowerCase() === normalized);
}
