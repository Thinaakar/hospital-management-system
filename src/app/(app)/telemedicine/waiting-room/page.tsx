'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Search, Plus, Clock, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QueuePatient {
  id: string;
  name: string;
  mrn: string;
  doctor: string;
  checkInTime: string;
  duration: string;
  priority: 'High' | 'Normal' | 'Urgent';
  status: 'In Lobby' | 'Admitting' | 'Disconnected';
}

const initialQueue: QueuePatient[] = [
  { id: 'Q001', name: 'Eleanor Whitfield', mrn: 'MRN-10045', doctor: 'Dr. James Mitchell', checkInTime: '09:20 AM', duration: '12 mins', priority: 'High', status: 'In Lobby' },
  { id: 'Q002', name: 'Marcus Chen', mrn: 'MRN-10046', doctor: 'Dr. Sarah Palmer', checkInTime: '09:35 AM', duration: '5 mins', priority: 'Normal', status: 'In Lobby' },
  { id: 'Q003', name: 'Isabella Rodriguez', mrn: 'MRN-10047', doctor: 'Dr. Aiden Foster', checkInTime: '09:10 AM', duration: '25 mins', priority: 'Urgent', status: 'In Lobby' }
];

const priorityStyles: Record<QueuePatient['priority'], string> = {
  Urgent: 'badge-error',
  High: 'badge-warning',
  Normal: 'bg-blue-50 text-blue-600 badge'
};

export default function VirtualWaitingRoomPage() {
  const [queue, setQueue] = useState(initialQueue);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Virtual Waiting Room</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Live patient queues, telemetry check-ins, and wait time analytics</p>
        </div>
      </motion.div>

      {/* Grid of Lobby Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[{ l: 'Total Queue', v: '3' }, { l: 'Average Wait Time', v: '14 mins' }, { l: 'Longest Wait', v: '25 mins', c: 'text-error' }].map((s) => (
          <div key={s.l} className="glass-card p-4 text-center">
            <p className={cn('text-xl font-display font-bold', s.c || 'text-primary')}>{s.v}</p>
            <p className="text-[10px] text-ivory-500 font-heading mt-0.5">{s.l}</p>
          </div>
        ))}
      </div>

      {/* Lobby queue */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card overflow-hidden">
        <div className="px-6 py-4 border-b border-ivory-200/40">
          <h3 className="section-heading text-sm">Active Telehealth Lobby Queue</h3>
        </div>
        <table className="table-premium">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Checked In</th>
              <th>Wait Time</th>
              <th>Assigned Doctor</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {queue.map((item) => (
              <tr key={item.id}>
                <td>
                  <div>
                    <p className="text-sm font-heading font-semibold text-primary">{item.name}</p>
                    <p className="text-[10px] text-ivory-500 font-mono">{item.mrn}</p>
                  </div>
                </td>
                <td className="text-sm text-ivory-500 font-heading">{item.checkInTime}</td>
                <td>
                  <span className="flex items-center gap-1 text-xs text-rose-500 font-mono font-semibold">
                    <Clock size={12} /> {item.duration}
                  </span>
                </td>
                <td className="text-sm text-primary font-heading font-semibold">{item.doctor}</td>
                <td>
                  <span className={priorityStyles[item.priority]}>{item.priority}</span>
                </td>
                <td>
                  <span className="badge bg-gold-50 text-gold-700">{item.status}</span>
                </td>
                <td>
                  <a href="/telemedicine" className="btn-gold flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold w-fit">
                    <Play size={10} /> Admit Patient
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
