'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollText, Search, ClipboardList, Pill, Activity, ShieldAlert, Heart, Calendar, FileText, ArrowRight } from 'lucide-react';
import { mockPatients } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import type { Patient } from '@/lib/types';

interface EMRTimelineEvent {
  date: string;
  type: 'Note' | 'Diagnosis' | 'Prescription' | 'Lab' | 'Radiology';
  title: string;
  description: string;
  provider: string;
  details?: string[];
}

const mockEMRTimelines: Record<string, EMRTimelineEvent[]> = {
  P001: [
    { date: 'Jun 8, 2026', type: 'Note', title: 'Cardiology Follow-up Note', description: 'Patient reports stable breathing, chest pain resolved. Heart sounds normal.', provider: 'Dr. James Mitchell', details: ['SOAP: Patient stable post-discharge', 'Vitals: BP 122/80, HR 72, SpO2 98%'] },
    { date: 'Jun 4, 2026', type: 'Prescription', title: 'Cardiac Therapy Plan', description: 'Metoprolol 50mg (Once daily), Aspirin 81mg (Daily)', provider: 'Dr. James Mitchell' },
    { date: 'Jun 1, 2026', type: 'Diagnosis', title: 'Hypertension Crisis Resolved', description: 'Managed successfully with IV beta-blockers in ICU.', provider: 'Dr. James Mitchell' },
    { date: 'Jun 1, 2026', type: 'Lab', title: 'Complete Blood Count (CBC) & Troponin', description: 'Troponin levels elevated (0.15 ng/mL) initially, returned to baseline.', provider: 'Pathology Lab' },
    { date: 'Jun 1, 2026', type: 'Radiology', title: 'Chest X-Ray (PA View)', description: 'Normal heart size, clear lung fields, no effusion.', provider: 'Radiology Lab' }
  ],
  P002: [
    { date: 'Jun 7, 2026', type: 'Radiology', title: 'Right Knee MRI Scan', description: 'Grade II ACL Tear with minor joint effusion.', provider: 'Radiology Lab' },
    { date: 'Jun 3, 2026', type: 'Note', title: 'Orthopedic Intake Note', description: 'Sports injury during soccer. Severe swelling on right knee.', provider: 'Dr. Sarah Palmer' }
  ]
};

export default function EMRPage() {
  const [selectedPatientId, setSelectedPatientId] = useState<string>('P001');
  const [search, setSearch] = useState('');

  const selectedPatient = mockPatients.find(p => p.id === selectedPatientId) || mockPatients[0];
  const timeline = mockEMRTimelines[selectedPatient.id] || [];

  const filteredPatients = mockPatients.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.medicalRecordNumber.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Electronic Medical Records</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Centralized digital chart management and diagnostic timelines</p>
        </div>
      </motion.div>

      {/* Main Split Screen */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Patient List Searcher */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="glass-card p-5 space-y-4 lg:col-span-1 h-[calc(100vh-220px)] flex flex-col">
          <h3 className="section-heading text-sm">Patient Search</h3>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ivory-400" />
            <input
              type="text" placeholder="Search patients or MRN..."
              value={search} onChange={(e) => setSearch(e.target.value)}
              className="input-premium pl-9 py-2 text-xs"
            />
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
            {filteredPatients.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedPatientId(p.id)}
                className={cn(
                  'w-full text-left p-3.5 rounded-xl border transition-all duration-300 flex items-center justify-between group',
                  selectedPatientId === p.id
                    ? 'bg-primary border-primary text-white shadow-md'
                    : 'bg-ivory-100/40 border-ivory-200/50 hover:bg-ivory-100 hover:border-gold/30 text-primary'
                )}
              >
                <div>
                  <h4 className={cn('text-xs font-heading font-bold', selectedPatientId === p.id ? 'text-white' : 'text-primary')}>{p.name}</h4>
                  <p className={cn('text-[10px] font-mono mt-0.5', selectedPatientId === p.id ? 'text-white/70' : 'text-ivory-500')}>{p.medicalRecordNumber}</p>
                </div>
                <ArrowRight size={14} className={cn('opacity-0 group-hover:opacity-100 transition-opacity', selectedPatientId === p.id ? 'text-white' : 'text-gold')} />
              </button>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Detailed EMR Timeline */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card p-6 lg:col-span-2 space-y-6 overflow-y-auto h-[calc(100vh-220px)] scrollbar-thin">
          {/* Patient EMR Banner */}
          <div className="p-4 rounded-xl bg-ivory-100/50 border border-ivory-200/40 flex flex-col md:flex-row justify-between gap-4">
            <div>
              <p className="text-[10px] text-ivory-500 uppercase tracking-widest font-heading font-bold">Active Chart</p>
              <h2 className="text-lg font-display font-bold text-primary mt-1">{selectedPatient.name}</h2>
              <p className="text-xs text-ivory-500 mt-0.5">{selectedPatient.gender} · {selectedPatient.dateOfBirth} · {selectedPatient.bloodGroup}</p>
            </div>
            <div className="flex gap-4 text-xs md:text-right">
              <div>
                <p className="text-ivory-500 font-heading">Primary Doctor</p>
                <p className="font-heading font-semibold text-primary mt-0.5">{selectedPatient.assignedDoctor}</p>
              </div>
              <div>
                <p className="text-ivory-500 font-heading">Department</p>
                <p className="font-heading font-semibold text-primary mt-0.5">{selectedPatient.department}</p>
              </div>
            </div>
          </div>

          {/* Vitals Summary row */}
          <div>
            <h3 className="section-heading text-sm mb-4">Vitals & Allergies</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3 bg-rose-500/5 rounded-xl border border-rose-500/10 text-center">
                <Heart size={16} className="text-rose-500 mx-auto mb-1.5" />
                <p className="text-xs text-ivory-500 font-heading">Heart Rate</p>
                <p className="text-base font-display font-bold text-rose-600 mt-0.5">72 bpm</p>
              </div>
              <div className="p-3 bg-blue-500/5 rounded-xl border border-blue-500/10 text-center">
                <Activity size={16} className="text-blue-500 mx-auto mb-1.5" />
                <p className="text-xs text-ivory-500 font-heading">Blood Pressure</p>
                <p className="text-base font-display font-bold text-blue-600 mt-0.5">122/80</p>
              </div>
              <div className="p-3 bg-orange-500/5 rounded-xl border border-orange-500/10 text-center">
                <ShieldAlert size={16} className="text-orange-500 mx-auto mb-1.5" />
                <p className="text-xs text-ivory-500 font-heading">Allergies</p>
                <p className="text-xs font-heading font-semibold text-orange-600 mt-1 truncate">
                  {selectedPatient.allergies.length > 0 ? selectedPatient.allergies.join(', ') : 'None'}
                </p>
              </div>
              <div className="p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10 text-center">
                <ScrollText size={16} className="text-emerald-500 mx-auto mb-1.5" />
                <p className="text-xs text-ivory-500 font-heading">Conditions</p>
                <p className="text-xs font-heading font-semibold text-emerald-600 mt-1 truncate">
                  {selectedPatient.conditions.length > 0 ? selectedPatient.conditions.join(', ') : 'Healthy'}
                </p>
              </div>
            </div>
          </div>

          {/* Timeline Events */}
          <div>
            <h3 className="section-heading text-sm mb-6">Patient Timeline</h3>
            {timeline.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-ivory-200/60 rounded-2xl">
                <ScrollText className="text-ivory-300 mx-auto mb-3" size={36} />
                <p className="text-sm font-heading font-medium text-ivory-500">No timeline entries found for this chart.</p>
              </div>
            ) : (
              <div className="relative border-l border-ivory-200 ml-3.5 space-y-6">
                {timeline.map((event, idx) => (
                  <div key={idx} className="relative pl-7 group">
                    {/* Circle Indicator */}
                    <div className={cn(
                      'absolute left-0 top-1.5 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-white transition-all duration-300 group-hover:scale-125',
                      event.type === 'Note' ? 'bg-blue-500' :
                      event.type === 'Diagnosis' ? 'bg-rose-500' :
                      event.type === 'Prescription' ? 'bg-amber-500' :
                      event.type === 'Lab' ? 'bg-violet-500' : 'bg-cyan-500'
                    )} />

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-ivory-400">{event.date}</span>
                        <span className="text-[10px] font-heading font-bold text-ivory-500 bg-ivory-100 px-1.5 py-0.5 rounded">
                          {event.type}
                        </span>
                      </div>
                      <h4 className="text-xs font-heading font-bold text-primary group-hover:text-gold transition-colors">{event.title}</h4>
                      <p className="text-xs text-ivory-500 leading-relaxed">{event.description}</p>
                      {event.details && (
                        <div className="mt-2 pl-3 border-l-2 border-ivory-200 space-y-1 text-[11px] text-ivory-400 font-medium">
                          {event.details.map((detail, dIdx) => (
                            <p key={dIdx}>{detail}</p>
                          ))}
                        </div>
                      )}
                      <p className="text-[10px] text-ivory-400 font-heading pt-1.5">Logged by: <span className="font-semibold">{event.provider}</span></p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
