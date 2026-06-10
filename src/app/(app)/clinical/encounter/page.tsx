'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle2, ClipboardList, Save, Stethoscope } from 'lucide-react';
import { useAppActions } from '@/components/ui/app-action-provider';
import {
  COMMON_LAB_TESTS,
  completeVisit,
  emptyEncounterForm,
  getActiveVisitAppointment,
  getAppointmentById,
  getEncounterAppointments,
  loadClinicalEncounter,
  saveClinicalEncounter,
  startVisitFromAppointment,
  type ClinicalEncounterForm,
} from '@/lib/data/hms-data';
import type { Appointment } from '@/lib/types';
import { cn } from '@/lib/utils';

const labPriorities = ['Routine', 'Urgent', 'STAT'];

function Section({
  title,
  description,
  children,
  delay = 0,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-card p-6 space-y-4"
    >
      <div>
        <h2 className="font-heading font-semibold text-primary text-sm">{title}</h2>
        {description && <p className="text-xs text-ivory-500 mt-0.5">{description}</p>}
      </div>
      {children}
    </motion.section>
  );
}

function FieldLabel({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="block text-xs font-heading font-semibold text-ivory-600 mb-1.5">
      {children}
      {required && <span className="text-danger ml-0.5">*</span>}
    </label>
  );
}

function EncounterPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useAppActions();

  const [mounted, setMounted] = useState(false);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [form, setForm] = useState<ClinicalEncounterForm>(emptyEncounterForm());
  const [saving, setSaving] = useState(false);

  const selectedAppointment = selectedId ? getAppointmentById(selectedId) : undefined;

  const refreshAppointments = useCallback(() => {
    setAppointments(getEncounterAppointments());
  }, []);

  const loadFormForAppointment = useCallback((appointmentId: string) => {
    setSelectedId(appointmentId);
    setForm(loadClinicalEncounter(appointmentId));
  }, []);

  useEffect(() => {
    refreshAppointments();
    const paramId = searchParams.get('id');
    const active = getActiveVisitAppointment();
    const initialId = paramId ?? active?.id ?? '';
    if (initialId && getAppointmentById(initialId)) {
      loadFormForAppointment(initialId);
    }
    setMounted(true);
  }, [searchParams, refreshAppointments, loadFormForAppointment]);

  const updateField = <K extends keyof ClinicalEncounterForm>(key: K, value: ClinicalEncounterForm[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const toggleLabTest = (test: string) => {
    setForm((prev) => ({
      ...prev,
      labTests: prev.labTests.includes(test)
        ? prev.labTests.filter((t) => t !== test)
        : [...prev.labTests, test],
    }));
  };

  const addCustomLabTest = () => {
    const name = form.customLabTest.trim();
    if (!name) return;
    setForm((prev) => ({
      ...prev,
      labTests: prev.labTests.includes(name) ? prev.labTests : [...prev.labTests, name],
      customLabTest: '',
    }));
  };

  const handleStartVisit = () => {
    if (!selectedId) return;
    const consultation = startVisitFromAppointment(selectedId);
    if (consultation) {
      toast('Visit started', 'success');
      refreshAppointments();
      loadFormForAppointment(selectedId);
    }
  };

  const handleSave = (complete = false) => {
    if (!selectedId) {
      toast('Select a patient visit first', 'error');
      return;
    }

    setSaving(true);
    try {
      saveClinicalEncounter(selectedId, form);
      if (complete) {
        const result = completeVisit(selectedId);
        if (result) {
          toast('Visit completed — ready for billing', 'success');
          router.push('/appointments/queue');
          return;
        }
        toast('Could not complete visit — ensure it is in progress', 'error');
      } else {
        toast('Encounter saved', 'success');
        loadFormForAppointment(selectedId);
      }
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Failed to save encounter', 'error');
    } finally {
      setSaving(false);
    }
  };

  const canStart =
    selectedAppointment &&
    (selectedAppointment.status === 'Confirmed' || selectedAppointment.status === 'Scheduled');
  const isInProgress = selectedAppointment?.status === 'In Progress';
  const isReadOnly =
    selectedAppointment?.status === 'Completed' ||
    selectedAppointment?.status === 'Cancelled' ||
    selectedAppointment?.status === 'No Show';

  return (
    <div className="space-y-6 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-start justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Clinical Encounter</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">
            Complete consultation, notes & lab orders in one place
          </p>
        </div>
        <Link
          href="/appointments/queue"
          className="btn-ghost flex items-center gap-2 self-start text-xs font-heading font-semibold px-4 py-2 rounded-xl border border-ivory-200/60"
        >
          <ClipboardList size={14} /> Back to Queue
        </Link>
      </motion.div>

      <Section title="Select visit" description="Choose today&apos;s appointment or start from queue" delay={0.05}>
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            className="input-premium flex-1"
            value={selectedId}
            disabled={!mounted}
            onChange={(e) => loadFormForAppointment(e.target.value)}
          >
            <option value="">— Select patient visit —</option>
            {appointments.map((apt) => (
              <option key={apt.id} value={apt.id}>
                {apt.patientName} · {apt.time} · {apt.doctorName} ({apt.status})
              </option>
            ))}
          </select>
          {canStart && (
            <button
              type="button"
              onClick={handleStartVisit}
              className="btn-gold flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-heading font-semibold whitespace-nowrap"
            >
              <Stethoscope size={16} /> Start visit
            </button>
          )}
        </div>

        {selectedAppointment && (
          <div className="flex flex-wrap gap-3 pt-2 text-xs font-heading">
            <span className="badge-gold">{selectedAppointment.patientName}</span>
            <span className="text-ivory-500">Dr. {selectedAppointment.doctorName}</span>
            <span className="text-ivory-500">{selectedAppointment.department}</span>
            <span className="text-ivory-500">{selectedAppointment.date} at {selectedAppointment.time}</span>
            {isInProgress && <span className="badge-warning">In Progress</span>}
            {isReadOnly && <span className="badge bg-ivory-100 text-ivory-500">Closed</span>}
          </div>
        )}

        {!selectedId && mounted && appointments.length === 0 && (
          <p className="text-sm text-ivory-500">
            No visits today.{' '}
            <Link href="/appointments/queue" className="text-brand-700 font-semibold hover:underline">
              Open queue
            </Link>{' '}
            to check in patients.
          </p>
        )}
      </Section>

      {selectedId && !isReadOnly && (
        <>
          <Section title="Consultation" description="Chief complaint and initial observations" delay={0.1}>
            <div>
              <FieldLabel required>Chief complaint</FieldLabel>
              <textarea
                className="input-premium min-h-[88px] resize-y"
                value={form.chiefComplaint}
                onChange={(e) => updateField('chiefComplaint', e.target.value)}
                placeholder="Primary reason for visit…"
              />
            </div>
            <div>
              <FieldLabel>Examination notes</FieldLabel>
              <textarea
                className="input-premium min-h-[72px] resize-y"
                value={form.consultationNotes}
                onChange={(e) => updateField('consultationNotes', e.target.value)}
                placeholder="Vitals, examination findings…"
              />
            </div>
          </Section>

          <Section title="Treatment plan" description="SOAP note or treatment instructions" delay={0.15}>
            <textarea
              className="input-premium min-h-[120px] resize-y"
              value={form.treatmentContent}
              onChange={(e) => updateField('treatmentContent', e.target.value)}
              placeholder="Subjective, objective, assessment, plan…"
            />
          </Section>

          <Section title="Lab tests needed" description="Select all tests to order for this visit" delay={0.2}>
            <div>
              <FieldLabel>Priority</FieldLabel>
              <select
                className="input-premium max-w-xs"
                value={form.labPriority}
                onChange={(e) => updateField('labPriority', e.target.value)}
              >
                {labPriorities.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {COMMON_LAB_TESTS.map((test) => (
                <label
                  key={test}
                  className={cn(
                    'flex items-center gap-2.5 px-3 py-2.5 rounded-xl border cursor-pointer transition-colors text-sm font-heading',
                    form.labTests.includes(test)
                      ? 'border-gold/50 bg-gold-50/60 text-primary'
                      : 'border-ivory-200/60 hover:border-brand-200 hover:bg-brand-50/30',
                  )}
                >
                  <input
                    type="checkbox"
                    checked={form.labTests.includes(test)}
                    onChange={() => toggleLabTest(test)}
                    className="rounded border-ivory-300 text-gold focus:ring-gold/30"
                  />
                  {test}
                </label>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                className="input-premium flex-1"
                value={form.customLabTest}
                onChange={(e) => updateField('customLabTest', e.target.value)}
                placeholder="Other test name…"
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomLabTest())}
              />
              <button
                type="button"
                onClick={addCustomLabTest}
                className="btn-ghost px-4 py-2.5 rounded-xl text-sm font-heading font-semibold whitespace-nowrap border border-ivory-200/60"
              >
                Add test
              </button>
            </div>

            {form.labTests.length > 0 && (
              <p className="text-xs text-ivory-500">
                {form.labTests.length} test{form.labTests.length !== 1 ? 's' : ''} selected:{' '}
                {form.labTests.join(', ')}
              </p>
            )}

            <div>
              <FieldLabel>Lab order notes</FieldLabel>
              <textarea
                className="input-premium min-h-[64px] resize-y"
                value={form.labNotes}
                onChange={(e) => updateField('labNotes', e.target.value)}
                placeholder="Reason for tests, fasting instructions…"
              />
            </div>
          </Section>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="flex flex-col sm:flex-row gap-3 pt-2"
          >
            <button
              type="button"
              disabled={saving || !isInProgress}
              onClick={() => handleSave(false)}
              className="btn-ghost flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-heading font-semibold text-sm disabled:opacity-50 border border-ivory-200/60"
            >
              <Save size={16} /> Save draft
            </button>
            <button
              type="button"
              disabled={saving || !isInProgress}
              onClick={() => handleSave(true)}
              className="btn-gold flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-heading font-semibold text-sm disabled:opacity-50"
            >
              <CheckCircle2 size={16} /> Complete visit
            </button>
            {!isInProgress && canStart && (
              <p className="text-xs text-ivory-500 self-center sm:ml-2">
                Click <strong>Start visit</strong> above to enable saving.
              </p>
            )}
          </motion.div>
        </>
      )}

      {selectedId && isReadOnly && (
        <Section title="Visit closed" delay={0.1}>
          <p className="text-sm text-ivory-500">
            This visit is {selectedAppointment?.status?.toLowerCase()}. View history on the{' '}
            <Link href="/clinical/timeline" className="text-brand-700 font-semibold hover:underline">
              Timeline
            </Link>{' '}
            tab.
          </p>
        </Section>
      )}
    </div>
  );
}

export default function ClinicalEncounterPage() {
  return (
    <Suspense fallback={<div className="text-sm text-ivory-500 font-heading">Loading encounter…</div>}>
      <EncounterPageContent />
    </Suspense>
  );
}
