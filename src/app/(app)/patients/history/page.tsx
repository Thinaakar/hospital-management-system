'use client';

import { getMedicalHistory } from '@/lib/data/hms-records';
import type { MedicalHistoryRecord } from '@/lib/types';
import { ModuleListPage } from '@/components/hms/module-list-page';
import { PageHeader } from '@/components/hms/page-header';

export default function PatientHistoryPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Patient History"
        description="Visit history and chronic conditions across all patients"
      />
      <ModuleListPage<MedicalHistoryRecord>
        title=""
        description=""
        preset="medicalHistory"
        createLabel="Add History"
        searchPlaceholder="Search patient history…"
        loadData={getMedicalHistory}
        searchFilter={(r, q) =>
          r.patientName.toLowerCase().includes(q) || r.condition.toLowerCase().includes(q)
        }
        columns={[
          { header: 'Patient', cell: (r) => <span className="font-medium">{r.patientName}</span> },
          { header: 'Condition', cell: (r) => <span className="font-medium">{r.condition}</span> },
          { header: 'Category', cell: (r) => <span className="badge-gold">{r.category}</span> },
          { header: 'Year', cell: (r) => <span className="text-ivory-500">{r.year ?? '—'}</span> },
          { header: 'Notes', cell: (r) => <span className="text-ivory-500">{r.notes ?? '—'}</span> },
        ]}
      />
    </div>
  );
}
