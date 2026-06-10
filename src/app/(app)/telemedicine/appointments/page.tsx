'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Video, Search, Plus, Calendar, Clock, VideoOff, CheckCircle } from 'lucide-react';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { cn } from '@/lib/utils';

interface VirtualAppointment {
  id: string;
  patient: string;
  mrn: string;
  doctor: string;
  time: string;
  date: string;
  type: string;
  status: 'Ready' | 'Scheduled' | 'Completed';
  meetingLink: string;
}

const mockVirtuals: VirtualAppointment[] = [
  { id: 'VAPT001', patient: 'Eleanor Whitfield', mrn: 'MRN-10045', doctor: 'Dr. James Mitchell', time: '09:30 AM', date: 'Jun 8, 2026', type: 'Cardiology Review', status: 'Ready', meetingLink: '/telemedicine' },
  { id: 'VAPT002', patient: 'Marcus Chen', mrn: 'MRN-10046', doctor: 'Dr. Sarah Palmer', time: '11:00 AM', date: 'Jun 8, 2026', type: 'Post-Op Consult', status: 'Scheduled', meetingLink: '/telemedicine' },
  { id: 'VAPT003', patient: 'David Okonkwo', mrn: 'MRN-10048', doctor: 'Dr. Priya Sharma', time: '02:30 PM', date: 'Jun 8, 2026', type: 'Dermatology Follow-up', status: 'Scheduled', meetingLink: '/telemedicine' }
];

export default function TelemedicineAppointmentsPage() {
  const [search, setSearch] = useState('');

  const filtered = mockVirtuals.filter(v => v.patient.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Online Appointments</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Virtual telehealth scheduling, patient portals, and meeting rooms</p>
        </div>
        <ModuleCreateButton preset="virtualAppointment">
          <Plus size={16} /> Schedule Visit
        </ModuleCreateButton>
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text" placeholder="Search virtual appointments by patient name..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-premium pl-10"
          />
        </div>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((v, i) => (
          <motion.div key={v.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.06 }} className="glass-card-hover p-5 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className={cn('badge text-[10px] font-heading font-semibold uppercase tracking-wider',
                    v.status === 'Ready' ? 'badge-success' : 'badge-gold'
                  )}>{v.status}</span>
                  <h3 className="font-heading font-bold text-base text-primary mt-2">{v.patient}</h3>
                  <p className="text-[10px] text-ivory-500 font-mono">MRN: {v.mrn}</p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center text-gold"><Video size={16} /></div>
              </div>

              <div className="space-y-2 text-xs text-ivory-500 border-t border-ivory-100 pt-3 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-ivory-400" />
                  <span>{v.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-ivory-400" />
                  <span>{v.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Video size={14} className="text-ivory-400" />
                  <span>{v.type}</span>
                </div>
              </div>
            </div>

            <a href={v.meetingLink} className="btn-gold text-center py-2 rounded-lg text-xs font-semibold block">
              {v.status === 'Ready' ? 'Join Consult' : 'View Room'}
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
