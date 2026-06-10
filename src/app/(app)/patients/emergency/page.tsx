'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Plus, Search, ShieldAlert, Activity, Heart, Clock, Ambulance } from 'lucide-react';
import { ConfirmButton } from '@/components/ui/action-buttons';
import { cn } from '@/lib/utils';

interface TriagePatient {
  id: string;
  name: string;
  age: number;
  gender: string;
  triageLevel: 'Immediate' | 'Very Urgent' | 'Urgent' | 'Standard' | 'Non-Urgent';
  chiefComplaint: string;
  vitals: { bp: string; hr: number; spo2: number; temp: string };
  assignedDoctor: string;
  erBed: string;
  elapsedTime: string;
}

const triagePatients: TriagePatient[] = [
  { id: 'ER001', name: 'James Carter', age: 54, gender: 'Male', triageLevel: 'Immediate', chiefComplaint: 'Acute Chest Pain, Dyspnea', vitals: { bp: '162/98', hr: 112, spo2: 91, temp: '98.6°F' }, assignedDoctor: 'Dr. Michael Torres', erBed: 'ICU-03', elapsedTime: '8 mins' },
  { id: 'ER002', name: 'Sophia Miller', age: 28, gender: 'Female', triageLevel: 'Very Urgent', chiefComplaint: 'Anaphylaxis (Peanut Allergy)', vitals: { bp: '105/65', hr: 124, spo2: 93, temp: '99.1°F' }, assignedDoctor: 'Dr. Michael Torres', erBed: 'ER-08', elapsedTime: '12 mins' },
  { id: 'ER003', name: 'Oliver Bennett', age: 41, gender: 'Male', triageLevel: 'Urgent', chiefComplaint: 'Open Fracture (Right Tibia)', vitals: { bp: '135/82', hr: 95, spo2: 98, temp: '98.9°F' }, assignedDoctor: 'Dr. Sarah Palmer', erBed: 'ER-12', elapsedTime: '22 mins' },
  { id: 'ER004', name: 'Emily Davis', age: 67, gender: 'Female', triageLevel: 'Standard', chiefComplaint: 'Abdominal Pain, Fever', vitals: { bp: '120/78', hr: 88, spo2: 97, temp: '101.2°F' }, assignedDoctor: 'Dr. Priya Sharma', erBed: 'ER-05', elapsedTime: '45 mins' },
];

const triageColors: Record<TriagePatient['triageLevel'], { bg: string; text: string; border: string }> = {
  Immediate: { bg: 'bg-rose-500/10', text: 'text-rose-500', border: 'border-rose-500/30' },
  'Very Urgent': { bg: 'bg-orange-500/10', text: 'text-orange-500', border: 'border-orange-500/30' },
  Urgent: { bg: 'bg-amber-500/10', text: 'text-amber-500', border: 'border-amber-500/30' },
  Standard: { bg: 'bg-blue-500/10', text: 'text-blue-500', border: 'border-blue-500/30' },
  'Non-Urgent': { bg: 'bg-slate-500/10', text: 'text-slate-500', border: 'border-slate-500/30' },
};

export default function EmergencyPage() {
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
            <h1 className="text-2xl font-display font-bold text-primary tracking-tight">ER & Emergency Hub</h1>
          </div>
          <p className="text-sm text-ivory-500 font-heading mt-1">Live trauma triage, active codes, and ER bed allocations</p>
        </div>
        <ConfirmButton
          title="Trigger Code Blue"
          message="This will alert the entire cardiac arrest response team. Continue?"
          confirmLabel="Trigger Alert"
          successMessage="Code Blue alert triggered"
          variant="danger"
          className="self-start"
        >
          <AlertTriangle size={16} /> Trigger Code Blue
        </ConfirmButton>
      </motion.div>

      {/* ER Status Panel */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active ER Beds', value: '18 / 24', sub: '75% Occupancy', icon: <Heart className="text-rose-500" /> },
          { label: 'Immediate Triage', value: '2', sub: 'Requires immediate care', icon: <ShieldAlert className="text-orange-500" /> },
          { label: 'Inbound Ambulances', value: '3', sub: 'Estimated ETA < 15m', icon: <Ambulance className="text-blue-500" /> },
          { label: 'On-Call Trauma Surgeons', value: '5', sub: 'All teams active', icon: <Activity className="text-gold" /> }
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} className="glass-card p-5 relative overflow-hidden">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-2xl font-display font-bold text-primary">{stat.value}</p>
                <p className="text-xs font-heading font-semibold text-ivory-500 mt-1">{stat.label}</p>
                <p className="text-[10px] text-ivory-400 mt-0.5">{stat.sub}</p>
              </div>
              <div className="w-9 h-9 rounded-xl bg-ivory-100 flex items-center justify-center text-ivory-500">{stat.icon}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Triage Queue */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="glass-card p-6 xl:col-span-2 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="section-heading">Active ER Patient Registry</h3>
              <p className="text-xs text-ivory-500 font-heading mt-0.5">Triage queue ranked by severity</p>
            </div>
            <div className="relative w-full sm:w-60">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ivory-400" />
              <input
                type="text" placeholder="Search ER patients..."
                value={search} onChange={(e) => setSearch(e.target.value)}
                className="input-premium pl-9 py-2 text-xs"
              />
            </div>
          </div>

          <div className="space-y-3">
            {triagePatients.map((patient) => {
              const color = triageColors[patient.triageLevel];
              return (
                <div key={patient.id} className={cn("p-4 rounded-xl border transition-all duration-300 hover:border-gold/30 bg-ivory-100/30 flex flex-col md:flex-row md:items-center gap-4 justify-between")}>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={cn("px-2.5 py-0.5 rounded-full text-[10px] font-heading font-bold uppercase tracking-wider border", color.bg, color.text, color.border)}>
                        {patient.triageLevel}
                      </span>
                      <span className="font-heading font-bold text-sm text-primary">{patient.name}</span>
                      <span className="text-xs text-ivory-500">({patient.gender}, {patient.age}y)</span>
                    </div>
                    <p className="text-xs text-primary font-medium">Chief Complaint: <span className="text-ivory-500">{patient.chiefComplaint}</span></p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1.5 text-[11px] text-ivory-500">
                      <span>BP: <span className="text-primary font-mono font-semibold">{patient.vitals.bp}</span></span>
                      <span>Pulse: <span className="text-primary font-mono font-semibold">{patient.vitals.hr} bpm</span></span>
                      <span>SpO₂: <span className={cn("font-mono font-semibold", patient.vitals.spo2 < 95 ? "text-rose-500 font-bold" : "text-primary")}>{patient.vitals.spo2}%</span></span>
                      <span>Temp: <span className="text-primary font-mono font-semibold">{patient.vitals.temp}</span></span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-3 md:pt-0 border-ivory-200/50">
                    <div className="text-left md:text-right">
                      <p className="text-xs font-heading font-semibold text-primary">{patient.erBed}</p>
                      <p className="text-[10px] text-ivory-500">{patient.assignedDoctor}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-[11px] text-rose-500 font-mono font-semibold bg-rose-500/5 px-2 py-1 rounded-lg">
                        <Clock size={12} /> {patient.elapsedTime}
                      </div>
                      <ConfirmButton
                        title={`Triage ${patient.name}`}
                        message={`Confirm triage assessment for ${patient.name}?`}
                        successMessage={`${patient.name} triaged successfully`}
                        className="px-3.5 py-1.5 text-xs rounded-lg"
                      >
                        Triage
                      </ConfirmButton>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Live Inbound Ambulance & Codes */}
        <div className="space-y-6">
          {/* Active Codes */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="glass-card p-6 border-rose-500/20 bg-rose-500/5">
            <h3 className="text-sm font-heading font-bold text-rose-600 uppercase tracking-wider mb-4 flex items-center gap-2">
              <ShieldAlert size={16} className="animate-pulse" /> Active Code Alerts
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-white/50 border border-rose-500/30 rounded-xl">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-heading font-bold text-rose-700">CODE BLUE — ICU Bed 03</h4>
                    <p className="text-[10px] text-ivory-500 mt-0.5">Cardiac arrest team dispatched. CPR in progress.</p>
                  </div>
                  <span className="text-[9px] font-mono text-rose-500 bg-rose-100 rounded px-1 py-0.5 font-bold">09:34 AM</span>
                </div>
              </div>
              <div className="p-3 bg-white/50 border border-orange-500/30 rounded-xl">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-heading font-bold text-orange-700">CODE RED — Kitchen/B1</h4>
                    <p className="text-[10px] text-ivory-500 mt-0.5">Smoke detected in Level B1 storage room. Fire team active.</p>
                  </div>
                  <span className="text-[9px] font-mono text-orange-500 bg-orange-100 rounded px-1 py-0.5 font-bold">09:12 AM</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Inbound Ambulances */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="glass-card p-6">
            <h3 className="section-heading text-sm mb-4">Inbound Ambulances</h3>
            <div className="space-y-3">
              {[
                { unit: 'Medic-12', eta: '4 mins', patient: 'Trauma — MVC', severity: 'Immediate' },
                { unit: 'Medic-08', eta: '9 mins', patient: 'Cardiac — STEMI', severity: 'Immediate' },
                { unit: 'Air-Rescue-1', eta: '14 mins', patient: 'Neurology — Stroke', severity: 'Very Urgent' }
              ].map((amb, i) => (
                <div key={i} className="p-3 rounded-xl border border-ivory-200/50 bg-ivory-100/30 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500"><Ambulance size={14} /></div>
                    <div>
                      <h4 className="text-xs font-heading font-bold text-primary">{amb.unit}</h4>
                      <p className="text-[10px] text-ivory-500">{amb.patient} · <span className="font-semibold text-rose-500">{amb.severity}</span></p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-heading font-bold text-gold-600">{amb.eta}</p>
                    <p className="text-[9px] text-ivory-400 font-heading">ETA</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
