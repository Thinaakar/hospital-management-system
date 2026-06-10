import type { AppointmentStatus } from '@/lib/types';

const STORAGE_KEY = 'medixa-appointment-status';

export function getAppointmentStatusOverrides(): Record<string, AppointmentStatus> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, AppointmentStatus>) : {};
  } catch {
    return {};
  }
}

export function setAppointmentStatusOverride(id: string, status: AppointmentStatus): void {
  if (typeof window === 'undefined') return;
  const overrides = getAppointmentStatusOverrides();
  overrides[id] = status;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
}
