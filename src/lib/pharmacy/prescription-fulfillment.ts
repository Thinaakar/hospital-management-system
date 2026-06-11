import type { PrescriptionRecord } from '@/lib/types';
import type { FormField } from '@/components/ui/app-action-provider';
import { formatCurrency, formatDate } from '@/lib/utils';

export type PrescriptionFulfillmentStatus = 'Pending' | 'Received' | 'Dispensed';

export const DEFAULT_DISPENSE_QUANTITY = 10;
export const DEFAULT_DISPENSE_AMOUNT = 50;

export function getPrescriptionFulfillmentStatus(
  rx: PrescriptionRecord,
): PrescriptionFulfillmentStatus {
  if (rx.dispensed) return 'Dispensed';
  if (rx.received) return 'Received';
  return 'Pending';
}

export function buildPharmacyPaymentPrefill(rx: PrescriptionRecord): Record<string, string> {
  const today = new Date().toISOString().slice(0, 10);
  return {
    patient: rx.patientName,
    medication: rx.medication,
    quantity: String(DEFAULT_DISPENSE_QUANTITY),
    amount: String(DEFAULT_DISPENSE_AMOUNT),
    date: today,
    payment: 'Cash',
    status: 'Completed',
  };
}

/** Read-only summary shown when completing payment from a prescription redirect. */
export function buildPrescriptionPaymentDescription(rx: PrescriptionRecord): string {
  const prefill = buildPharmacyPaymentPrefill(rx);
  return [
    `Patient: ${rx.patientName}`,
    `Medication: ${rx.medication}`,
    `Quantity: ${prefill.quantity}`,
    `Amount: ${formatCurrency(Number(prefill.amount))}`,
    `Date: ${formatDate(prefill.date)}`,
    '',
    'Choose payment type and status below.',
  ].join('\n');
}

/** Only payment type + status — other details come from the prescription. */
export function getPharmacyPaymentFromPrescriptionFields(): FormField[] {
  return [
    {
      name: 'payment',
      label: 'Payment Type',
      type: 'select',
      options: ['Cash', 'Card', 'Insurance'],
      required: true,
    },
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      options: ['Completed', 'Pending', 'Refunded'],
      required: true,
    },
  ];
}
