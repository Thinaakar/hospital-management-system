'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Search, Plus, Bed, ShieldCheck } from 'lucide-react';
import { ActionButton } from '@/components/ui/action-buttons';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { useAppActions } from '@/components/ui/app-action-provider';
import { cn } from '@/lib/utils';

interface ConsultationRoom {
  roomNum: string;
  dept: string;
  doctor: string;
  patient: string;
  status: 'Available' | 'Occupied' | 'Sanitizing' | 'Maintenance';
}

const mockRooms: ConsultationRoom[] = [
  { roomNum: 'Room 101', dept: 'Cardiology', doctor: 'Dr. James Mitchell', patient: 'Eleanor Whitfield', status: 'Occupied' },
  { roomNum: 'Room 102', dept: 'Cardiology', doctor: 'Dr. James Mitchell', patient: '—', status: 'Available' },
  { roomNum: 'Room 201', dept: 'Orthopedics', doctor: 'Dr. Sarah Palmer', patient: 'Marcus Chen', status: 'Occupied' },
  { roomNum: 'Room 202', dept: 'Orthopedics', doctor: '—', patient: '—', status: 'Sanitizing' }
];

const statusStyles: Record<ConsultationRoom['status'], string> = {
  Available: 'badge-success',
  Occupied: 'badge-error',
  Sanitizing: 'badge-warning',
  Maintenance: 'bg-slate-50 text-slate-600 badge'
};

export default function ConsultationRoomsPage() {
  const { openForm, toast } = useAppActions();
  const [search, setSearch] = useState('');

  const filtered = mockRooms.filter(r => r.roomNum.toLowerCase().includes(search.toLowerCase()) || r.dept.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Consultation Rooms</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Real-time room occupancy states, sanitation cycles, and doctor allocation</p>
        </div>
        <ModuleCreateButton preset="consultationRoom">
          <Plus size={16} /> Allocate Room
        </ModuleCreateButton>
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text" placeholder="Search rooms by number or department..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-premium pl-10"
          />
        </div>
      </motion.div>

      {/* Grid of rooms */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {filtered.map((room, i) => (
          <motion.div key={room.roomNum} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04 }} className="glass-card-hover p-5 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="font-mono text-xs font-bold text-primary bg-ivory-100 px-2 py-0.5 rounded">
                  {room.roomNum}
                </span>
                <span className={cn('badge text-[10px] font-heading font-bold uppercase tracking-wider', statusStyles[room.status])}>
                  {room.status}
                </span>
              </div>
              <h3 className="font-heading font-bold text-sm text-primary">{room.dept}</h3>
              <div className="space-y-1.5 mt-4 text-xs text-ivory-500 border-t border-ivory-100 pt-3">
                <p>Assigned Doctor: <span className="font-semibold text-primary">{room.doctor}</span></p>
                <p>Current Patient: <span className="font-semibold text-primary">{room.patient}</span></p>
              </div>
            </div>

            <ActionButton
              variant="gold"
              className="w-full text-center py-2 rounded-lg font-semibold mt-4"
              onClick={() =>
                openForm({
                  title: 'Edit Assignment',
                  description: `Update assignment for ${room.roomNum}`,
                  fields: [
                    { name: 'name', label: 'Assigned Doctor', placeholder: room.doctor, required: true },
                    { name: 'notes', label: 'Current Patient', placeholder: room.patient, required: true },
                  ],
                  submitLabel: 'Save Assignment',
                  onSubmit: () => toast('Room assignment updated successfully', 'success'),
                })
              }
            >
              Edit Assignment
            </ActionButton>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
