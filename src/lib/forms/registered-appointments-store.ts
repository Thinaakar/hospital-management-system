import type { Appointment, AppointmentType } from '@/lib/types';

const STORAGE_KEY = 'medixa-registered-appointments';

export function getRegisteredAppointments(): Appointment[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Appointment[]) : [];
  } catch {
    return [];
  }
}

export function addRegisteredAppointment(input: {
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
  const existing = getRegisteredAppointments();

  const appointment: Appointment = {
    id: `APT${Date.now()}`,
    patientId: input.patientId,
    patientName: input.patientName,
    doctorId: input.doctorId,
    doctorName: input.doctorName,
    department: input.department,
    date: input.date,
    time: input.time,
    duration: Number(input.duration) || 30,
    type: input.type as AppointmentType,
    status: 'Scheduled',
    priority: (input.priority as Appointment['priority']) || 'Normal',
    notes: input.notes?.trim() || undefined,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, appointment]));
  return appointment;
}

export function updateRegisteredAppointment(
  id: string,
  patch: Partial<Appointment>,
): Appointment | null {
  const existing = getRegisteredAppointments();
  const index = existing.findIndex((a) => a.id === id);
  if (index === -1) return null;
  existing[index] = { ...existing[index], ...patch };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  return existing[index];
}
