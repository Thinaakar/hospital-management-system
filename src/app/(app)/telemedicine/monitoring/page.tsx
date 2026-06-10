'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Search, AlertCircle, Heart, Thermometer, Wind } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TelemetryPatient {
  id: string;
  name: string;
  mrn: string;
  device: string;
  vitals: { hr: number; bp: string; spo2: number; temp: string };
  status: 'Normal' | 'Warning' | 'Critical';
}

const monitoredPatients: TelemetryPatient[] = [
  { id: 'RPM001', name: 'Eleanor Whitfield', mrn: 'MRN-10045', device: 'Medixa Wearable V4', vitals: { hr: 72, bp: '122/80', spo2: 98, temp: '98.6°F' }, status: 'Normal' },
  { id: 'RPM002', name: 'Isabella Rodriguez', mrn: 'MRN-10047', device: 'Medixa Wearable V4', vitals: { hr: 110, bp: '142/95', spo2: 92, temp: '100.4°F' }, status: 'Critical' },
  { id: 'RPM003', name: 'Raj Patel', mrn: 'MRN-10050', device: 'Cardio Monitor X', vitals: { hr: 85, bp: '130/85', spo2: 96, temp: '98.9°F' }, status: 'Warning' }
];

const statusBadge: Record<TelemetryPatient['status'], string> = {
  Normal: 'badge-success',
  Warning: 'badge-warning',
  Critical: 'badge-error'
};

export default function RemoteMonitoringPage() {
  const [search, setSearch] = useState('');

  const filtered = monitoredPatients.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Remote Patient Monitoring (RPM)</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Real-time wearable analytics, telemetry feeds, and bio-alert notifications</p>
        </div>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((patient, i) => (
          <motion.div key={patient.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.06 }} className="glass-card-hover p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-heading font-bold text-base text-primary">{patient.name}</h3>
                <p className="text-[10px] text-ivory-500 font-mono">Device: {patient.device}</p>
              </div>
              <span className={cn('badge text-[10px] font-heading font-bold uppercase tracking-wider', statusBadge[patient.status])}>
                {patient.status}
              </span>
            </div>

            {/* Grid of vitals */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="p-3 bg-rose-500/5 rounded-xl border border-rose-500/10 flex items-center gap-2">
                <Heart size={14} className="text-rose-500 shrink-0" />
                <div>
                  <p className="text-[10px] text-ivory-500 font-heading">Pulse</p>
                  <p className="text-xs font-heading font-bold text-primary">{patient.vitals.hr} bpm</p>
                </div>
              </div>
              <div className="p-3 bg-blue-500/5 rounded-xl border border-blue-500/10 flex items-center gap-2">
                <Activity size={14} className="text-blue-500 shrink-0" />
                <div>
                  <p className="text-[10px] text-ivory-500 font-heading">Blood Press</p>
                  <p className="text-xs font-heading font-bold text-primary">{patient.vitals.bp}</p>
                </div>
              </div>
              <div className="p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10 flex items-center gap-2">
                <Wind size={14} className="text-emerald-500 shrink-0" />
                <div>
                  <p className="text-[10px] text-ivory-500 font-heading">SpO₂</p>
                  <p className="text-xs font-heading font-bold text-primary">{patient.vitals.spo2}%</p>
                </div>
              </div>
              <div className="p-3 bg-orange-500/5 rounded-xl border border-orange-500/10 flex items-center gap-2">
                <Thermometer size={14} className="text-orange-500 shrink-0" />
                <div>
                  <p className="text-[10px] text-ivory-500 font-heading">Temp</p>
                  <p className="text-xs font-heading font-bold text-primary">{patient.vitals.temp}</p>
                </div>
              </div>
            </div>

            {patient.status === 'Critical' && (
              <div className="mt-4 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-center gap-2 text-rose-700 text-xs font-medium">
                <AlertCircle size={14} className="animate-pulse" />
                <span>Urgent: High Troponin / Pulse alert detected.</span>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
