'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollText, Search, Plus, Calendar, FileText, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ModuleCreateButton } from '@/components/ui/module-create-button';

interface SOAPNote {
  id: string;
  patient: string;
  mrn: string;
  date: string;
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
  doctor: string;
}

const initialNotes: SOAPNote[] = [
  {
    id: 'NOTE001',
    patient: 'Eleanor Whitfield',
    mrn: 'MRN-10045',
    date: 'Jun 8, 2026',
    subjective: 'Patient reports mild headache, denies chest tightness or palpitations. Adheres to medications.',
    objective: 'Vitals: BP 124/82, Temp 98.4F, Pulse 68, Chest clear to auscultation.',
    assessment: 'Essential hypertension well controlled on Lisinopril.',
    plan: 'Continue current medication regimen. Recheck vitals in 2 weeks.',
    doctor: 'Dr. James Mitchell'
  },
  {
    id: 'NOTE002',
    patient: 'Marcus Chen',
    mrn: 'MRN-10046',
    date: 'Jun 7, 2026',
    subjective: 'Complains of right knee throbbing, rated 4/10. Swelling decreased since initial visit.',
    objective: 'Moderate joint effusion, mild joint line tenderness, flexion restricted to 95 degrees.',
    assessment: 'Right knee acute injury — ACL tear post-stabilization stage.',
    plan: 'Initiate physical therapy twice weekly. Ice pack local treatment.',
    doctor: 'Dr. Sarah Palmer'
  }
];

export default function ClinicalNotesPage() {
  const [selectedNoteId, setSelectedNoteId] = useState<string>('NOTE001');
  const [search, setSearch] = useState('');

  const selectedNote = initialNotes.find(n => n.id === selectedNoteId) || initialNotes[0];
  const filtered = initialNotes.filter(n => n.patient.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Treatment Notes</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Structured clinical notes, clinical history, and assessment records</p>
        </div>
        <ModuleCreateButton preset="clinicalNote">
          <Plus size={16} /> New SOAP Note
        </ModuleCreateButton>
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: notes list */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="glass-card p-5 space-y-4 lg:col-span-1">
          <h3 className="section-heading text-sm">Notes Registry</h3>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ivory-400" />
            <input
              type="text" placeholder="Search by patient name..."
              value={search} onChange={(e) => setSearch(e.target.value)}
              className="input-premium pl-9 py-2 text-xs"
            />
          </div>

          <div className="space-y-2">
            {filtered.map((note) => (
              <button
                key={note.id}
                onClick={() => setSelectedNoteId(note.id)}
                className={cn(
                  'w-full text-left p-3.5 rounded-xl border transition-all duration-300 flex items-center justify-between group',
                  selectedNoteId === note.id
                    ? 'bg-primary border-primary text-white shadow-md'
                    : 'bg-ivory-100/40 border-ivory-200/50 hover:bg-ivory-100 hover:border-gold/30 text-primary'
                )}
              >
                <div>
                  <h4 className={cn('text-xs font-heading font-bold', selectedNoteId === note.id ? 'text-white' : 'text-primary')}>{note.patient}</h4>
                  <p className={cn('text-[10px] font-mono mt-0.5', selectedNoteId === note.id ? 'text-white/70' : 'text-ivory-500')}>{note.date}</p>
                </div>
                <ChevronRight size={14} className={cn('opacity-0 group-hover:opacity-100 transition-opacity', selectedNoteId === note.id ? 'text-white' : 'text-gold')} />
              </button>
            ))}
          </div>
        </motion.div>

        {/* Right column: SOAP note detail */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card p-6 lg:col-span-2 space-y-6">
          <div className="border-b border-ivory-200/60 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
            <div>
              <p className="text-[10px] text-ivory-400 font-mono">{selectedNote.id}</p>
              <h3 className="text-lg font-display font-bold text-primary">{selectedNote.patient}</h3>
              <p className="text-xs text-ivory-500 mt-0.5">MRN: {selectedNote.mrn} · Date: {selectedNote.date}</p>
            </div>
            <div className="text-sm text-ivory-500 font-heading">
              By: <span className="font-semibold text-primary">{selectedNote.doctor}</span>
            </div>
          </div>

          {/* SOAP Details */}
          <div className="space-y-4">
            {[
              { title: 'S (Subjective) — Patient Statements', content: selectedNote.subjective, color: 'border-blue-500/20 bg-blue-500/5 text-blue-800' },
              { title: 'O (Objective) — Clinical Vitals & Exams', content: selectedNote.objective, color: 'border-violet-500/20 bg-violet-500/5 text-violet-800' },
              { title: 'A (Assessment) — Diagnosis & State', content: selectedNote.assessment, color: 'border-rose-500/20 bg-rose-500/5 text-rose-800' },
              { title: 'P (Plan) — Prescriptions & Next Steps', content: selectedNote.plan, color: 'border-emerald-500/20 bg-emerald-500/5 text-emerald-800' }
            ].map((section, idx) => (
              <div key={idx} className={cn('p-4 rounded-xl border', section.color)}>
                <h4 className="text-xs font-heading font-bold uppercase tracking-wider mb-2">{section.title}</h4>
                <p className="text-sm font-medium leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
