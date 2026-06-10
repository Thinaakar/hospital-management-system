'use client';

import { getDiagnoses, removeClinicalRecord } from '@/lib/data/hms-records';
import type { DiagnosisRecord } from '@/lib/types';
import { ModuleListPage } from '@/components/hms/module-list-page';
import { formatDate } from '@/lib/utils';

export default function DiagnosisPage() {
  return (
    <ModuleListPage<DiagnosisRecord>
      title="Diagnosis"
      description="Record and review patient diagnoses"
      preset="diagnosis"
      createLabel="Log Diagnosis"
      searchPlaceholder="Search by patient or diagnosis…"
      loadData={getDiagnoses}
      searchFilter={(r, q) =>
        r.patientName.toLowerCase().includes(q) || r.diagnosis.toLowerCase().includes(q)
      }
      onDelete={(id) => removeClinicalRecord('diagnoses', id)}
      columns={[
        { header: 'Patient', cell: (r) => <span className="font-medium">{r.patientName}</span> },
        { header: 'Code', cell: (r) => <span className="font-mono text-xs">{r.code}</span> },
        { header: 'Diagnosis', cell: (r) => <span className="font-medium">{r.diagnosis}</span> },
        { header: 'Category', cell: (r) => <span className="badge-gold">{r.category}</span> },
        { header: 'Doctor', cell: (r) => <span className="text-ivory-500">{r.doctorName}</span> },
        { header: 'Date', cell: (r) => <span className="text-ivory-500">{formatDate(r.date)}</span> },
      ]}
    />
  );
}
