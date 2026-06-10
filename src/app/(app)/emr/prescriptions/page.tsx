'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Pill } from 'lucide-react';
import { dispensePrescription } from '@/lib/data/hms-data';
import { getPrescriptions, removeClinicalRecord } from '@/lib/data/hms-records';
import type { PrescriptionRecord } from '@/lib/types';
import { ModuleListPage } from '@/components/hms/module-list-page';
import { useAppActions } from '@/components/ui/app-action-provider';
import { formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

export default function PrescriptionsPage() {
  const router = useRouter();
  const { toast } = useAppActions();
  const [, setTick] = useState(0);
  const refresh = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleDispense = (rx: PrescriptionRecord) => {
    const sale = dispensePrescription(rx.id);
    if (sale) {
      toast(`Dispensed to pharmacy — ${sale.id}`, 'success');
      refresh();
      router.push('/pharmacy/sales');
    } else {
      toast('Already dispensed or prescription not found', 'error');
    }
  };

  return (
    <ModuleListPage<PrescriptionRecord>
      title="Prescriptions"
      description="Issue prescriptions during a visit, then dispense to Pharmacy"
      preset="prescription"
      createLabel="New Prescription"
      searchPlaceholder="Search prescriptions…"
      loadData={getPrescriptions}
      searchFilter={(r, q) =>
        r.patientName.toLowerCase().includes(q) || r.medication.toLowerCase().includes(q)
      }
      onDelete={(id) => removeClinicalRecord('prescriptions', id)}
      renderActions={(r) =>
        r.dispensed ? (
          <span className="badge-success text-[10px]">Dispensed</span>
        ) : (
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
        )
      }
      columns={[
        { header: 'Patient', cell: (r) => <span className="font-medium">{r.patientName}</span> },
        { header: 'Medication', cell: (r) => <span className="font-medium">{r.medication}</span> },
        { header: 'Dosage', cell: (r) => <span className="text-ivory-500">{r.dosage}</span> },
        { header: 'Frequency', cell: (r) => <span className="text-ivory-500">{r.frequency}</span> },
        { header: 'Doctor', cell: (r) => <span className="text-ivory-500">{r.doctorName}</span> },
        { header: 'Date', cell: (r) => <span className="text-ivory-500">{formatDate(r.date)}</span> },
        { header: 'Status', cell: (r) => (
          <span className={r.dispensed ? 'badge-success' : 'badge-gold'}>
            {r.dispensed ? 'Dispensed' : 'Pending'}
          </span>
        ) },
      ]}
    />
  );
}
