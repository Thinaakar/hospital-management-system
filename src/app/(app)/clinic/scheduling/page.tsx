'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Clock } from 'lucide-react';
import { ActionButton } from '@/components/ui/action-buttons';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { useAppActions } from '@/components/ui/app-action-provider';
import { getAllDoctors } from '@/lib/data/hms-data';
import { cn } from '@/lib/utils';
import type { Doctor } from '@/lib/types';

type ShiftStatus = 'On Duty' | 'Off Duty' | 'On Call' | 'Leave';

interface ScheduleRow {
  id: string;
  name: string;
  dept: string;
  shift: string;
  status: ShiftStatus;
}

function doctorsToSchedule(doctors: Doctor[]): ScheduleRow[] {
  return doctors.flatMap((doctor) => {
    if (!doctor.schedule?.length) {
      return [{
        id: `${doctor.id}-default`,
        name: doctor.name,
        dept: doctor.department,
        shift: '09:00 — 17:00',
        status: doctor.status === 'Available' ? 'On Duty' : 'Off Duty',
      }];
    }
    return doctor.schedule.map((slot, index) => ({
      id: `${doctor.id}-${slot.day}-${index}`,
      name: doctor.name,
      dept: doctor.department,
      shift: `${slot.startTime} — ${slot.endTime} (${slot.day})`,
      status: (slot.isAvailable ? 'On Duty' : 'Off Duty') as ShiftStatus,
    }));
  });
}

const shiftStatus: Record<ShiftStatus, string> = {
  'On Duty': 'badge-success',
  'On Call': 'badge-gold',
  'Off Duty': 'bg-slate-50 text-slate-600 badge',
  Leave: 'badge-error',
};

export default function DoctorSchedulingPage() {
  const { openForm, toast } = useAppActions();
  const [search, setSearch] = useState('');
  const [schedule, setSchedule] = useState<ScheduleRow[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setSchedule(doctorsToSchedule(getAllDoctors()));
    setMounted(true);
  }, []);

  const filtered = schedule.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.dept.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Doctor Schedules</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Roster from registered doctors in Administration</p>
        </div>
        <ModuleCreateButton preset="doctorSchedule">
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
                  <ActionButton
                    variant="gold"
                    className="px-3.5 py-1.5 rounded-lg"
                    onClick={() =>
                      openForm({
                        title: 'Modify Shift',
                        description: `Update duty hours for ${item.name}`,
                        fields: [
                          { name: 'name', label: 'Shift Hours', placeholder: item.shift, required: true },
                          { name: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Optional details' },
                        ],
                        submitLabel: 'Update Shift',
                        onSubmit: () => toast('Shift updated successfully', 'success'),
                      })
                    }
                  >
                    Modify Shift
                  </ActionButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
