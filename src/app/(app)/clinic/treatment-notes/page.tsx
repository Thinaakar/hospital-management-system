'use client';

import { getTreatmentNotes, removeClinicalRecord } from '@/lib/data/hms-records';
import type { TreatmentNote } from '@/lib/types';
import { ModuleListPage } from '@/components/hms/module-list-page';
import { formatDate } from '@/lib/utils';

export default function TreatmentNotesPage() {
  return (
    <ModuleListPage<TreatmentNote>
      title="Treatment Notes"
      description="Clinical notes and treatment plans for patients"
      preset="clinicalNote"
      createLabel="Add Note"
      searchPlaceholder="Search by patient or content…"
      loadData={getTreatmentNotes}
      searchFilter={(r, q) =>
        r.patientName.toLowerCase().includes(q) || r.content.toLowerCase().includes(q)
      }
      onDelete={(id) => removeClinicalRecord('treatmentNotes', id)}
      columns={[
        { header: 'Patient', cell: (r) => <span className="font-medium">{r.patientName}</span> },
        { header: 'Doctor', cell: (r) => <span className="text-ivory-500">{r.doctorName}</span> },
        { header: 'Date', cell: (r) => <span className="text-ivory-500">{formatDate(r.date)}</span> },
        { header: 'Note', cell: (r) => <span className="text-ivory-500 max-w-md truncate block">{r.content}</span> },
      ]}
    />
  );
}
