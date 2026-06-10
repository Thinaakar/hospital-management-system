'use client';

import { getConsultations, removeClinicalRecord } from '@/lib/data/hms-records';
import type { ConsultationRecord } from '@/lib/types';
import { ModuleListPage } from '@/components/hms/module-list-page';
import { formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

const statusStyle: Record<string, string> = {
  Completed: 'badge-success',
  Scheduled: 'badge-gold',
  'In Progress': 'badge-warning',
};

export default function ConsultationPage() {
  return (
    <ModuleListPage<ConsultationRecord>
      title="Consultation Records"
      description="Track patient consultations from visit to completion"
      preset="consultation"
      createLabel="New Consultation"
      searchPlaceholder="Search by patient or complaint…"
      loadData={getConsultations}
      searchFilter={(r, q) =>
        r.patientName.toLowerCase().includes(q) || r.chiefComplaint.toLowerCase().includes(q)
      }
      onDelete={(id) => removeClinicalRecord('consultations', id)}
      columns={[
        { header: 'Patient', cell: (r) => <span className="font-medium">{r.patientName}</span> },
        { header: 'Doctor', cell: (r) => <span className="text-ivory-500">{r.doctorName}</span> },
        { header: 'Date', cell: (r) => <span className="text-ivory-500">{formatDate(r.date)}</span> },
        { header: 'Chief Complaint', cell: (r) => <span className="text-ivory-500 max-w-xs truncate block">{r.chiefComplaint}</span> },
        { header: 'Status', cell: (r) => <span className={cn(statusStyle[r.status])}>{r.status}</span> },
      ]}
    />
  );
}
