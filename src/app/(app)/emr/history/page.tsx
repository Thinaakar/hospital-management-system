'use client';

import { useEffect, useState } from 'react';
import { getMedicalHistory, getPatientVisitSummaries, removeClinicalRecord } from '@/lib/data/hms-records';
import { getPatientOptions } from '@/lib/data/hms-data';
import { getPrescriptionFulfillmentStatus } from '@/lib/pharmacy/prescription-fulfillment';
import type {
  ConsultationRecord,
  DiagnosisRecord,
  LabReportRecord,
  MedicalHistoryRecord,
  PatientVisitSummary,
  PrescriptionRecord,
  TreatmentNote,
} from '@/lib/types';
import { ModuleListPage } from '@/components/hms/module-list-page';
import { PageHeader } from '@/components/hms/page-header';
import { ClientOnly } from '@/components/ui/client-only';
import { SafeSelect } from '@/components/ui/hydration-safe';
import { formatDate } from '@/lib/utils';

function DetailLine({ label, value }: { label: string; value?: string | null }) {
  if (!value?.trim()) return null;
  return (
    <p>
      <span className="text-ivory-400">{label}:</span> {value}
    </p>
  );
}

function VisitSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-heading font-semibold text-brand-700 uppercase tracking-wide">{title}</p>
      <div className="text-sm text-ivory-600 space-y-0.5 pl-0.5">{children}</div>
    </div>
  );
}

function ConsultationBlock({ record }: { record: ConsultationRecord }) {
  return (
    <VisitSection title="Consultation">
      <DetailLine label="Complaint" value={record.chiefComplaint} />
      <DetailLine label="Notes" value={record.notes} />
      <DetailLine label="Status" value={record.status} />
    </VisitSection>
  );
}

function DiagnosisBlock({ record }: { record: DiagnosisRecord }) {
  return (
    <VisitSection title="Diagnosis">
      <DetailLine label="Condition" value={record.diagnosis} />
      <DetailLine label="Code" value={record.code} />
      <DetailLine label="Category" value={record.category} />
      <DetailLine label="Notes" value={record.notes} />
    </VisitSection>
  );
}

function TreatmentBlock({ record }: { record: TreatmentNote }) {
  return (
    <VisitSection title="Treatment">
      <DetailLine label="Plan" value={record.content} />
    </VisitSection>
  );
}

function PrescriptionBlock({ record }: { record: PrescriptionRecord }) {
  return (
    <VisitSection title="Prescription">
      <DetailLine label="Medication" value={record.medication} />
      <DetailLine label="Dosage" value={record.dosage} />
      <DetailLine label="Frequency" value={record.frequency} />
      <DetailLine label="Duration" value={record.duration} />
      <DetailLine label="Status" value={getPrescriptionFulfillmentStatus(record)} />
      <DetailLine label="Notes" value={record.notes} />
    </VisitSection>
  );
}

function LabBlock({ record }: { record: LabReportRecord }) {
  return (
    <VisitSection title="Lab">
      <DetailLine label="Test" value={record.testName} />
      <DetailLine label="Priority" value={record.priority} />
      <DetailLine label="Status" value={record.status} />
      <DetailLine label="Notes" value={record.notes} />
    </VisitSection>
  );
}

function VisitDetailsCell({ visit }: { visit: PatientVisitSummary }) {
  const hasData =
    visit.consultations.length ||
    visit.diagnoses.length ||
    visit.treatmentNotes.length ||
    visit.prescriptions.length ||
    visit.labReports.length;

  if (!hasData) {
    return <span className="text-sm text-ivory-400">No visit records</span>;
  }

  return (
    <div className="space-y-3 min-w-[280px] max-w-2xl">
      {visit.consultations.map((r) => (
        <ConsultationBlock key={r.id} record={r} />
      ))}
      {visit.diagnoses.map((r) => (
        <DiagnosisBlock key={r.id} record={r} />
      ))}
      {visit.treatmentNotes.map((r) => (
        <TreatmentBlock key={r.id} record={r} />
      ))}
      {visit.prescriptions.map((r) => (
        <PrescriptionBlock key={r.id} record={r} />
      ))}
      {visit.labReports.map((r) => (
        <LabBlock key={r.id} record={r} />
      ))}
    </div>
  );
}

export default function MedicalHistoryPage() {
  const [selectedPatient, setSelectedPatient] = useState('');
  const [visits, setVisits] = useState<PatientVisitSummary[]>([]);
  const [patientOptions, setPatientOptions] = useState<{ id: string; name: string }[]>([]);

  useEffect(() => {
    setPatientOptions(getPatientOptions());
    setVisits(getPatientVisitSummaries(selectedPatient || undefined));
  }, [selectedPatient]);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Medical History & Timeline"
        description="One row per visit with all clinical details"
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
        <div className="glass-card overflow-hidden">
          <div className="px-6 py-5 border-b border-ivory-200/40">
            <h3 className="section-heading">Care Timeline</h3>
            <p className="text-xs text-ivory-500 font-heading mt-1">
              {visits.length} visit{visits.length === 1 ? '' : 's'}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="table-premium">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Visit details</th>
                </tr>
              </thead>
              <tbody>
                {visits.map((visit) => (
                  <tr key={visit.id}>
                    <td className="text-sm text-ivory-500 whitespace-nowrap align-top">{formatDate(visit.date)}</td>
                    <td className="text-sm font-medium align-top">{visit.patientName}</td>
                    <td className="text-sm text-ivory-500 align-top whitespace-nowrap">{visit.doctorName ?? '—'}</td>
                    <td className="align-top py-4">
                      <VisitDetailsCell visit={visit} />
                    </td>
                  </tr>
                ))}
                {visits.length === 0 && (
                  <tr>
                    <td colSpan={4} className="text-center py-8 text-sm text-ivory-400">
                      No visit records yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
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
