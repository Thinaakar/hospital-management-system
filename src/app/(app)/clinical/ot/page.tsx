'use client';

import { motion } from 'framer-motion';
import { Scissors, Clock, CheckCircle2, AlertTriangle, Plus } from 'lucide-react';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { cn } from '@/lib/utils';

const theatres = [
  { id: 'OT-01', name: 'Operation Theatre 1', type: 'General', status: 'In Use', surgery: 'Appendectomy', surgeon: 'Dr. Sarah Palmer', patient: 'Marcus Chen', startTime: '09:00 AM', estEnd: '11:30 AM' },
  { id: 'OT-02', name: 'Operation Theatre 2', type: 'Cardiac', status: 'In Use', surgery: 'CABG Surgery', surgeon: 'Dr. James Mitchell', patient: 'Raj Patel', startTime: '08:00 AM', estEnd: '02:00 PM' },
  { id: 'OT-03', name: 'Operation Theatre 3', type: 'Neuro', status: 'Scheduled', surgery: 'Craniotomy', surgeon: 'Dr. Aiden Foster', patient: 'Isabella Rodriguez', startTime: '02:00 PM', estEnd: '06:00 PM' },
  { id: 'OT-04', name: 'Operation Theatre 4', type: 'General', status: 'Available', surgery: '—', surgeon: '—', patient: '—', startTime: '—', estEnd: '—' },
  { id: 'OT-05', name: 'Operation Theatre 5', type: 'Ortho', status: 'Maintenance', surgery: '—', surgeon: '—', patient: '—', startTime: '—', estEnd: '—' },
];

const statusConfig: Record<string, { color: string; bg: string; dot: string }> = {
  'In Use': { color: 'text-error-600', bg: 'bg-error-50', dot: 'bg-error' },
  Scheduled: { color: 'text-warning-600', bg: 'bg-warning-50', dot: 'bg-warning' },
  Available: { color: 'text-success-600', bg: 'bg-success-50', dot: 'bg-success' },
  Maintenance: { color: 'text-ivory-500', bg: 'bg-ivory-100', dot: 'bg-ivory-400' },
};

export default function OTPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Operation Theatre</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Surgical scheduling and OT management</p>
        </div>
        <ModuleCreateButton preset="otBooking">
          <Plus size={16} /> Schedule Surgery
        </ModuleCreateButton>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {theatres.map((ot, i) => {
          const cfg = statusConfig[ot.status];
          return (
            <motion.div key={ot.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.07 }}
              className="glass-card-hover p-6 cursor-pointer">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Scissors size={16} className="text-ivory-400" />
                  <h3 className="font-heading font-bold text-primary">{ot.name}</h3>
                </div>
                <div className={cn('flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-heading font-semibold', cfg.bg, cfg.color)}>
                  <span className={cn('w-1.5 h-1.5 rounded-full', cfg.dot)} />
                  {ot.status}
                </div>
              </div>
              <p className="text-xs text-ivory-400 font-heading uppercase tracking-wider mb-3">Type: {ot.type}</p>
              {ot.status !== 'Available' && ot.status !== 'Maintenance' ? (
                <div className="space-y-2 pt-3 border-t border-ivory-200/40 text-sm">
                  <div className="flex justify-between"><span className="text-ivory-500">Surgery</span><span className="font-medium text-primary">{ot.surgery}</span></div>
                  <div className="flex justify-between"><span className="text-ivory-500">Surgeon</span><span className="font-medium text-primary">{ot.surgeon}</span></div>
                  <div className="flex justify-between"><span className="text-ivory-500">Patient</span><span className="font-medium text-primary">{ot.patient}</span></div>
                  <div className="flex justify-between"><span className="text-ivory-500">Time</span><span className="font-medium text-primary">{ot.startTime} — {ot.estEnd}</span></div>
                </div>
              ) : (
                <div className="pt-3 border-t border-ivory-200/40 text-center py-6">
                  <p className="text-sm text-ivory-400 font-heading">{ot.status === 'Maintenance' ? 'Under maintenance' : 'Theatre available for scheduling'}</p>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
