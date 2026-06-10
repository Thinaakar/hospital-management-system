'use client';

import { useEffect, useState } from 'react';
import { getMedicalHistory, getPatientTimeline, removeClinicalRecord } from '@/lib/data/hms-records';
import { getPatientOptions } from '@/lib/data/hms-data';
import type { MedicalHistoryRecord, TimelineEvent } from '@/lib/types';
import { ModuleListPage } from '@/components/hms/module-list-page';
import { PageHeader } from '@/components/hms/page-header';
import { ClientOnly } from '@/components/ui/client-only';
import { SafeSelect } from '@/components/ui/hydration-safe';
import { formatDate } from '@/lib/utils';

export default function MedicalHistoryPage() {
  const [selectedPatient, setSelectedPatient] = useState('');
  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
  const [patientOptions, setPatientOptions] = useState<{ id: string; name: string }[]>([]);

  useEffect(() => {
    setPatientOptions(getPatientOptions());
    setTimeline(getPatientTimeline(selectedPatient || undefined));
  }, [selectedPatient]);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Medical History & Timeline"
        description="Patient medical history and complete care timeline"
      />

      <ClientOnly fallback={<div className="glass-card p-4 h-20 animate-pulse" />}>
        <div className="glass-card p-4">
          <label className="text-xs font-heading font-semibold text-ivory-500 block mb-2">
            Filter timeline by patient
          </label>
          <SafeSelect
            value={selectedPatient}
            onChange={(e) => setSelectedPatient(e.target.value)}
            className="input-premium max-w-sm"
          >
            <option value="">All patients</option>
            {patientOptions.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name}
              </option>
            ))}
          </SafeSelect>
        </div>
      </ClientOnly>

      <ClientOnly fallback={<div className="glass-card p-6 animate-pulse h-32" />}>
        <div className="glass-card p-5">
          <h3 className="text-sm font-heading font-semibold text-primary mb-4">Care Timeline</h3>
          <div className="space-y-3">
            {timeline.length === 0 && (
              <p className="text-sm text-ivory-400">No timeline events yet.</p>
            )}
            {timeline.map((ev) => (
              <div key={`${ev.type}-${ev.id}`} className="flex gap-3 p-3 rounded-xl bg-ivory-50 border border-ivory-100">
                <div className="w-2 h-2 rounded-full bg-brand-500 mt-2 shrink-0" />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-heading font-semibold text-brand-700">{ev.type}</span>
                    <span className="text-xs text-ivory-400">{formatDate(ev.date)}</span>
                    <span className="text-xs text-ivory-500">· {ev.patientName}</span>
                  </div>
                  <p className="text-sm font-medium text-primary mt-0.5">{ev.title}</p>
                  <p className="text-xs text-ivory-500 mt-0.5">{ev.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ClientOnly>

      <ModuleListPage<MedicalHistoryRecord>
        title="History Records"
        description=""
        preset="medicalHistory"
        createLabel="Log History"
        searchPlaceholder="Search history…"
        loadData={getMedicalHistory}
        searchFilter={(r, q) =>
          r.patientName.toLowerCase().includes(q) || r.condition.toLowerCase().includes(q)
        }
        onDelete={(id) => removeClinicalRecord('medicalHistory', id)}
        columns={[
          { header: 'Patient', cell: (r) => <span className="font-medium">{r.patientName}</span> },
          { header: 'Condition', cell: (r) => <span className="font-medium">{r.condition}</span> },
          { header: 'Category', cell: (r) => <span className="badge-gold">{r.category}</span> },
          { header: 'Year', cell: (r) => <span className="text-ivory-500">{r.year ?? '—'}</span> },
          { header: 'Notes', cell: (r) => <span className="text-ivory-500 truncate max-w-xs block">{r.notes ?? '—'}</span> },
        ]}
      />
    </div>
  );
}
