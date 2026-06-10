'use client';

import { getLabReports, removeClinicalRecord } from '@/lib/data/hms-records';
import type { LabReportRecord } from '@/lib/types';
import { ModuleListPage } from '@/components/hms/module-list-page';
import { formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

const statusStyle: Record<string, string> = {
  Ordered: 'badge-gold',
  'In Progress': 'badge-warning',
  Completed: 'badge-success',
};

export default function LabReportsPage() {
  return (
    <ModuleListPage<LabReportRecord>
      title="Lab Reports"
      description="Order and track laboratory tests"
      preset="labReport"
      createLabel="Order Test"
      searchPlaceholder="Search lab reports…"
      loadData={getLabReports}
      searchFilter={(r, q) =>
        r.patientName.toLowerCase().includes(q) || r.testName.toLowerCase().includes(q)
      }
      onDelete={(id) => removeClinicalRecord('labReports', id)}
      columns={[
        { header: 'Patient', cell: (r) => <span className="font-medium">{r.patientName}</span> },
        { header: 'Test', cell: (r) => <span className="font-medium">{r.testName}</span> },
        { header: 'Priority', cell: (r) => <span className="badge-gold">{r.priority}</span> },
        { header: 'Status', cell: (r) => <span className={cn(statusStyle[r.status])}>{r.status}</span> },
        { header: 'Doctor', cell: (r) => <span className="text-ivory-500">{r.doctorName}</span> },
        { header: 'Date', cell: (r) => <span className="text-ivory-500">{formatDate(r.date)}</span> },
      ]}
    />
  );
}
