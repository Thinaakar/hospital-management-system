'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Pill } from 'lucide-react';
import { sendPrescriptionToPharmacy } from '@/lib/data/hms-data';
import { getPrescriptions, removeClinicalRecord } from '@/lib/data/hms-records';
import { getPrescriptionFulfillmentStatus } from '@/lib/pharmacy/prescription-fulfillment';
import type { PrescriptionRecord } from '@/lib/types';
import { ModuleListPage } from '@/components/hms/module-list-page';
import { useAppActions } from '@/components/ui/app-action-provider';
import { usePermissions } from '@/hooks/use-permissions';
import { formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

const fulfillmentBadge: Record<string, string> = {
  Pending: 'badge-gold',
  Received: 'badge bg-blue-50 text-blue-700',
  Dispensed: 'badge-success',
};

function StatusBadge({ status }: { status: string }) {
  return (
    <span className={cn('badge text-[10px] font-heading font-semibold', fulfillmentBadge[status])}>
      {status}
    </span>
  );
}

export default function PrescriptionsPage() {
  const router = useRouter();
  const { toast } = useAppActions();
  const { can } = usePermissions();
  const canFulfill = can('pharmacy.update');
  const canDelete = can('emr.delete');
  const [, setTick] = useState(0);
  const refresh = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleDispense = (rx: PrescriptionRecord) => {
    const updated = sendPrescriptionToPharmacy(rx.id);
    if (updated) {
      toast('Sent to pharmacy — complete payment', 'info');
      refresh();
      router.push(`/pharmacy/payment?prescriptionId=${rx.id}`);
    } else {
      toast('Cannot send this prescription to pharmacy', 'error');
    }
  };

  const handleCompletePayment = (rx: PrescriptionRecord) => {
    router.push(`/pharmacy/payment?prescriptionId=${rx.id}`);
  };

  return (
    <ModuleListPage<PrescriptionRecord>
      title="Prescriptions"
      description="Doctors create prescriptions; pharmacy staff dispense and record payment"
      preset="prescription"
      createLabel="New Prescription"
      searchPlaceholder="Search prescriptions…"
      loadData={getPrescriptions}
      searchFilter={(r, q) =>
        r.patientName.toLowerCase().includes(q) || r.medication.toLowerCase().includes(q)
      }
      onDelete={canDelete ? (id) => removeClinicalRecord('prescriptions', id) : undefined}
      renderActions={(r) => {
        const status = getPrescriptionFulfillmentStatus(r);
        if (!canFulfill) {
          return <StatusBadge status={status} />;
        }
        if (status === 'Dispensed') {
          return <StatusBadge status={status} />;
        }
        if (status === 'Received') {
          return (
            <button
              type="button"
              onClick={() => handleCompletePayment(r)}
              className={cn(
                'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-heading font-semibold',
                'text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-100',
              )}
            >
              <Pill size={12} /> Complete payment
            </button>
          );
        }
        return (
          <button
            type="button"
            onClick={() => handleDispense(r)}
            className={cn(
              'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-heading font-semibold',
              'text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-100',
            )}
          >
            <Pill size={12} /> Dispense
          </button>
        );
      }}
      columns={[
        { header: 'Patient', cell: (r) => <span className="font-medium">{r.patientName}</span> },
        { header: 'Medication', cell: (r) => <span className="font-medium">{r.medication}</span> },
        { header: 'Dosage', cell: (r) => <span className="text-ivory-500">{r.dosage}</span> },
        { header: 'Frequency', cell: (r) => <span className="text-ivory-500">{r.frequency}</span> },
        { header: 'Doctor', cell: (r) => <span className="text-ivory-500">{r.doctorName}</span> },
        { header: 'Date', cell: (r) => <span className="text-ivory-500">{formatDate(r.date)}</span> },
        {
          header: 'Status',
          cell: (r) => <StatusBadge status={getPrescriptionFulfillmentStatus(r)} />,
        },
      ]}
    />
  );
}
