import type { DoctorSchedule } from '@/lib/types';

export type ShiftStatus = 'On Duty' | 'Off Duty' | 'On Call' | 'Leave';

export interface ScheduleSlot extends DoctorSchedule {
  shiftStatus: ShiftStatus;
  notes?: string;
}

const STORAGE_KEY = 'medixa-doctor-schedule-overrides';

function readOverrides(): Record<string, ScheduleSlot[]> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, ScheduleSlot[]>) : {};
  } catch {
    return {};
  }
}

function writeOverrides(data: Record<string, ScheduleSlot[]>): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function statusToAvailable(status: ShiftStatus): boolean {
  return status === 'On Duty' || status === 'On Call';
}

export function buildScheduleSlot(input: {
  day: string;
  startTime: string;
  endTime: string;
  status: ShiftStatus;
  notes?: string;
}): ScheduleSlot {
  return {
    day: input.day,
    startTime: input.startTime.trim(),
    endTime: input.endTime.trim(),
    isAvailable: statusToAvailable(input.status),
    shiftStatus: input.status,
    notes: input.notes?.trim() || undefined,
  };
}

export function getEffectiveDoctorSchedule(doctorId: string, seed: DoctorSchedule[]): ScheduleSlot[] {
  const override = readOverrides()[doctorId];
  if (override?.length) return override;
  if (!seed.length) return [];
  return seed.map((slot) => ({
    ...slot,
    shiftStatus: (slot.isAvailable ? 'On Duty' : 'Off Duty') as ShiftStatus,
  }));
}

export function saveDoctorSchedule(doctorId: string, schedule: ScheduleSlot[]): void {
  const data = readOverrides();
  data[doctorId] = schedule;
  writeOverrides(data);
}

export function upsertDoctorScheduleSlot(
  doctorId: string,
  seed: DoctorSchedule[],
  slot: ScheduleSlot,
  slotIndex?: number,
): ScheduleSlot[] {
  const current = [...getEffectiveDoctorSchedule(doctorId, seed)];

  if (slotIndex !== undefined && slotIndex >= 0 && slotIndex < current.length) {
    current[slotIndex] = slot;
    return current;
  }

  const dayIndex = current.findIndex((s) => s.day === slot.day);
  if (dayIndex >= 0) {
    current[dayIndex] = slot;
    return current;
  }

  return [...current, slot];
}

export function addDoctorScheduleFromForm(
  doctorId: string,
  seed: DoctorSchedule[],
  values: Record<string, string>,
): ScheduleSlot[] {
  const slot = buildScheduleSlot({
    day: values.day,
    startTime: values.startTime,
    endTime: values.endTime,
    status: values.status as ShiftStatus,
    notes: values.notes,
  });
  const updated = upsertDoctorScheduleSlot(doctorId, seed, slot);
  saveDoctorSchedule(doctorId, updated);
  return updated;
}

export function updateDoctorScheduleFromForm(
  doctorId: string,
  seed: DoctorSchedule[],
  slotIndex: number,
  values: Record<string, string>,
): ScheduleSlot[] {
  const slot = buildScheduleSlot({
    day: values.day,
    startTime: values.startTime,
    endTime: values.endTime,
    status: values.status as ShiftStatus,
    notes: values.notes,
  });
  const updated = upsertDoctorScheduleSlot(doctorId, seed, slot, slotIndex);
  saveDoctorSchedule(doctorId, updated);
  return updated;
}
