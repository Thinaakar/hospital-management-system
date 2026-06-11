'use client';

import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Clock } from 'lucide-react';
import { ActionButton } from '@/components/ui/action-buttons';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { useAppActions } from '@/components/ui/app-action-provider';
import { usePermissions } from '@/hooks/use-permissions';
import { getAllDoctors } from '@/lib/data/hms-data';
import {
  getEffectiveDoctorSchedule,
  updateDoctorScheduleFromForm,
  type ShiftStatus,
} from '@/lib/forms/doctor-schedule-store';
import { cn } from '@/lib/utils';
import type { Doctor } from '@/lib/types';

const SHIFT_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const SHIFT_STATUSES: ShiftStatus[] = ['On Duty', 'On Call', 'Off Duty', 'Leave'];

interface ScheduleRow {
  id: string;
  doctorId: string;
  slotIndex: number;
  name: string;
  dept: string;
  day: string;
  startTime: string;
  endTime: string;
  status: ShiftStatus;
  notes?: string;
  shift: string;
}

function doctorsToSchedule(doctors: Doctor[]): ScheduleRow[] {
  return doctors.flatMap((doctor) => {
    const slots = getEffectiveDoctorSchedule(doctor.id, doctor.schedule ?? []);
    if (!slots.length) {
      return [{
        id: `${doctor.id}-default-0`,
        doctorId: doctor.id,
        slotIndex: 0,
        name: doctor.name,
        dept: doctor.department,
        day: 'Mon',
        startTime: '09:00',
        endTime: '17:00',
        status: (doctor.status === 'Available' ? 'On Duty' : 'Off Duty') as ShiftStatus,
        notes: undefined,
        shift: '09:00 — 17:00',
      }];
    }
    return slots.map((slot, index) => ({
      id: `${doctor.id}-${slot.day}-${index}`,
      doctorId: doctor.id,
      slotIndex: index,
      name: doctor.name,
      dept: doctor.department,
      day: slot.day,
      startTime: slot.startTime,
      endTime: slot.endTime,
      status: slot.shiftStatus,
      notes: slot.notes,
      shift: `${slot.startTime} — ${slot.endTime} (${slot.day})`,
    }));
  });
}

const shiftStatus: Record<ShiftStatus, string> = {
  'On Duty': 'badge-success',
  'On Call': 'badge-gold',
  'Off Duty': 'bg-slate-50 text-slate-600 badge',
  Leave: 'badge-error',
};

const modifyShiftFields = [
  {
    name: 'day',
    label: 'Day',
    type: 'select' as const,
    options: SHIFT_DAYS,
    required: true,
  },
  { name: 'startTime', label: 'Start Time', placeholder: '09:00', required: true },
  { name: 'endTime', label: 'End Time', placeholder: '17:00', required: true },
  {
    name: 'status',
    label: 'Status',
    type: 'select' as const,
    options: SHIFT_STATUSES,
    required: true,
  },
  { name: 'notes', label: 'Notes', type: 'textarea' as const, placeholder: 'Optional details' },
];

export default function DoctorSchedulingPage() {
  const { openForm, toast } = useAppActions();
  const { can } = usePermissions();
  const canManageSchedule = can('doctors.update');
  const [search, setSearch] = useState('');
  const [schedule, setSchedule] = useState<ScheduleRow[]>([]);
  const [mounted, setMounted] = useState(false);

  const refresh = useCallback(() => {
    setSchedule(doctorsToSchedule(getAllDoctors()));
  }, []);

  useEffect(() => {
    refresh();
    setMounted(true);
  }, [refresh]);

  const filtered = schedule.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.dept.toLowerCase().includes(search.toLowerCase()),
  );

  const handleModifyShift = (item: ScheduleRow) => {
    const doctor = getAllDoctors().find((d) => d.id === item.doctorId);
    if (!doctor) {
      toast('Doctor not found', 'error');
      return;
    }

    openForm({
      title: 'Modify Shift',
      description: `Update duty hours for ${item.name}`,
      fields: modifyShiftFields,
      initialValues: {
        day: item.day,
        startTime: item.startTime,
        endTime: item.endTime,
        status: item.status,
        notes: item.notes ?? '',
      },
      submitLabel: 'Update Shift',
      onSubmit: (values) => {
        try {
          updateDoctorScheduleFromForm(doctor.id, doctor.schedule ?? [], item.slotIndex, values);
          refresh();
          toast('Shift updated successfully', 'success');
        } catch (err) {
          toast(err instanceof Error ? err.message : 'Could not update shift', 'error');
        }
      },
    });
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Doctor Schedules</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Manage physician duty rosters and shift hours</p>
        </div>
        <ModuleCreateButton preset="doctorSchedule" onSaved={refresh}>
          <Plus size={16} /> Schedule Shift
        </ModuleCreateButton>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-4"
      >
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text"
            placeholder="Search schedule by doctor or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-premium pl-10"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="glass-card overflow-hidden"
      >
        <table className="table-premium">
          <thead>
            <tr>
              <th>Doctor Name</th>
              <th>Department</th>
              <th>Duty Hours</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {mounted && filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center text-sm text-ivory-500 py-8">
                  No schedule entries match your search.
                </td>
              </tr>
            )}
            {filtered.map((item) => (
              <tr key={item.id}>
                <td className="text-sm font-heading font-semibold text-primary">{item.name}</td>
                <td className="text-sm text-ivory-500 font-heading">{item.dept}</td>
                <td>
                  <div className="flex items-center gap-1.5 text-xs text-primary font-mono font-semibold">
                    <Clock size={12} className="text-ivory-400" />
                    {item.shift}
                  </div>
                </td>
                <td>
                  <span className={cn('badge text-[10px] font-heading font-semibold uppercase tracking-wider', shiftStatus[item.status])}>
                    {item.status}
                  </span>
                </td>
                <td>
                  {canManageSchedule ? (
                    <ActionButton
                      variant="gold"
                      className="px-3.5 py-1.5 rounded-lg"
                      onClick={() => handleModifyShift(item)}
                    >
                      Modify Shift
                    </ActionButton>
                  ) : (
                    <span className="text-xs text-ivory-400">View only</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
