/**
 * Routes form submissions to the unified HMS data layer.
 */

import {
  createInvoice,
  completePharmacyPaymentFromPrescription,
  getActiveVisitAppointmentId,
  recordPayment,
  recordPharmacySale,
} from '@/lib/data/hms-data';
import {
  addConsultation,
  addDiagnosis,
  addLabReport,
  addMedicalHistory,
  addMedicine,
  addPrescription,
  addSupplier,
  addTreatmentNote,
} from '@/lib/data/hms-records';
import { addDoctorScheduleFromForm } from '@/lib/forms/doctor-schedule-store';
import { findDoctorByName, getAllDoctors } from '@/lib/data/hms-data';
import type { FormPresetId } from '@/lib/forms/modal-form-presets';

function parseInvoiceRef(value: string): string | undefined {
  if (!value || value.startsWith('—')) return undefined;
  return value.split(' — ')[0]?.trim() || undefined;
}

export function submitFormPreset(preset: FormPresetId, values: Record<string, string>): void {
  switch (preset) {
    case 'invoice':
      createInvoice({
        patientName: values.patient,
        doctorName: values.doctor || undefined,
        amount: Number(values.amount),
        description: values.description,
        source: values.source,
      });
      return;

    case 'payment':
      recordPayment({
        patientName: values.patient,
        amount: Number(values.amount),
        method: values.method as 'Credit Card' | 'Cash' | 'Insurance EFT' | 'Bank Transfer',
        invoiceId: parseInvoiceRef(values.invoiceRef ?? ''),
        date: values.date,
        status: values.status as 'Completed' | 'Pending' | 'Reconciled',
        notes: values.notes,
      });
      return;

    case 'pharmacySale':
      if (values.prescriptionId?.trim()) {
        completePharmacyPaymentFromPrescription(values.prescriptionId.trim(), {
          customer: values.patient || 'Walk-in',
          medication: values.medication,
          quantity: Number(values.quantity),
          amount: Number(values.amount),
          date: values.date,
          payment: values.payment as 'Cash' | 'Card' | 'Insurance',
          status: values.status as 'Completed' | 'Pending' | 'Refunded',
        });
        return;
      }
      recordPharmacySale({
        customer: values.patient || 'Walk-in',
        medication: values.medication,
        quantity: Number(values.quantity),
        amount: Number(values.amount),
        date: values.date,
        payment: values.payment as 'Cash' | 'Card' | 'Insurance',
        status: values.status as 'Completed' | 'Pending' | 'Refunded',
      });
      return;

    case 'consultation':
      addConsultation({
        patientName: values.patient,
        doctorName: values.doctor,
        chiefComplaint: values.chiefComplaint,
        notes: values.notes,
      });
      return;

    case 'diagnosis':
      addDiagnosis({
        patientName: values.patient,
        doctorName: values.doctor,
        code: values.code,
        diagnosis: values.term || values.diagnosis,
        category: values.category,
        notes: values.notes,
      });
      return;

    case 'clinicalNote':
      addTreatmentNote({
        patientName: values.patient,
        doctorName: values.doctor,
        content: values.content,
      });
      return;

    case 'medicalHistory':
      addMedicalHistory({
        patientName: values.patient,
        condition: values.condition,
        category: values.type,
        year: values.year,
        notes: values.notes,
      });
      return;

    case 'prescription':
      addPrescription({
        patientName: values.patient,
        doctorName: values.doctor,
        medication: values.medication,
        dosage: values.dosage,
        frequency: values.frequency,
        duration: values.duration,
        notes: values.notes,
        appointmentId: getActiveVisitAppointmentId(),
      });
      return;

    case 'labReport':
      addLabReport({
        patientName: values.patient,
        doctorName: values.doctor,
        testName: values.test,
        priority: values.priority,
        notes: values.notes,
      });
      return;

    case 'medication':
      addMedicine({
        name: values.name,
        category: values.category,
        stock: Number(values.stock),
        minStock: Number(values.minStock),
        unit: values.unit,
        price: Number(values.price),
      });
      return;

    case 'supplier':
      addSupplier({
        name: values.name,
        contact: values.contact,
        phone: values.phone,
        email: values.email,
        address: values.address,
      });
      return;

    case 'doctorSchedule': {
      const doctor = findDoctorByName(values.doctor);
      if (!doctor) throw new Error('Doctor not found');
      const full = getAllDoctors().find((d) => d.id === doctor.id);
      if (!full) throw new Error('Doctor not found');
      addDoctorScheduleFromForm(full.id, full.schedule ?? [], values);
      return;
    }

    default:
      break;
  }
}
