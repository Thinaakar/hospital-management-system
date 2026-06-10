import type { Doctor, DoctorStatus } from '@/lib/types';

const STORAGE_KEY = 'medixa-registered-doctors';

const defaultSchedule = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => ({
  day,
  startTime: '09:00',
  endTime: '17:00',
  isAvailable: true,
}));

export function getRegisteredDoctors(): Doctor[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Doctor[]) : [];
  } catch {
    return [];
  }
}

export function addRegisteredDoctor(input: {
  name: string;
  specialization: string;
  department: string;
  phone?: string;
  email?: string;
  experience?: string;
  consultationFee?: string;
  status?: string;
}): Doctor {
  const existing = getRegisteredDoctors();
  const slug = input.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.+|\.+$/g, '');
  const email = input.email?.trim() || `${slug || 'doctor'}@medixa.com`;

  const doctor: Doctor = {
    id: `D${Date.now()}`,
    name: input.name.trim(),
    email: email.toLowerCase(),
    phone: input.phone?.trim() || '—',
    specialization: input.specialization.trim(),
    department: input.department,
    status: (input.status as DoctorStatus) || 'Available',
    experience: Number(input.experience) || 0,
    qualification: 'MD',
    rating: 0,
    totalPatients: 0,
    joinDate: new Date().toISOString().slice(0, 10),
    consultationFee: Number(input.consultationFee) || 0,
    schedule: defaultSchedule,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, doctor]));
  return doctor;
}

export function isDoctorEmailTaken(email: string, mockEmails: string[]): boolean {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return false;
  if (mockEmails.some((e) => e.toLowerCase() === normalized)) return true;
  return getRegisteredDoctors().some((d) => d.email.toLowerCase() === normalized);
}
