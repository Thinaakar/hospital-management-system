import type { FormField } from '@/components/ui/app-action-provider';
import { getDoctorOptions, getOpenInvoices, getPatientOptions } from '@/lib/data/hms-data';
import { formatCurrency } from '@/lib/utils';

function patientField(required = true): FormField {
  const options =
    typeof window !== 'undefined'
      ? getPatientOptions().map((p) => p.name)
      : ['John', 'Divya'];
  return {
    name: 'patient',
    label: 'Patient',
    type: 'select',
    placeholder: 'Select patient',
    required,
    options: options.length ? options : ['No patients — register one first'],
  };
}

function doctorField(required = true): FormField {
  const options =
    typeof window !== 'undefined'
      ? getDoctorOptions().map((d) => d.name)
      : ['Dr. Vijay', 'Dr. Ajay'];
  return {
    name: 'doctor',
    label: 'Doctor',
    type: 'select',
    placeholder: 'Select doctor',
    required,
    options: options.length ? options : ['No doctors — add one first'],
  };
}

export interface FormPresetConfig {
  title: string;
  description?: string;
  submitLabel?: string;
  successMessage: string;
  permission?: string;
  getFields: () => FormField[];
  getInitialValues?: () => Record<string, string>;
  validate?: (values: Record<string, string>) => string | null;
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export const FORM_PRESETS = {
  medicalHistory: {
    title: 'Log Medical History',
    description: 'Record surgical, chronic, social, or family history',
    submitLabel: 'Log History',
    successMessage: 'Medical history entry logged',
    permission: 'emr.create',
    getFields: () => [
      patientField(),
      { name: 'condition', label: 'History Entry', placeholder: 'e.g. Type 2 Diabetes', required: true },
      {
        name: 'type',
        label: 'Category',
        type: 'select',
        required: true,
        options: ['Surgical', 'Chronic Medical', 'Social History', 'Family History'],
      },
      { name: 'year', label: 'Year / Period', placeholder: 'e.g. 2020' },
      { name: 'notes', label: 'Clinical Notes', type: 'textarea', placeholder: 'Details and context' },
    ],
  },
  prescription: {
    title: 'New Prescription',
    description: 'Create a prescription and route to pharmacy',
    submitLabel: 'Create Prescription',
    successMessage: 'Prescription created and routed to pharmacy',
    permission: 'emr.create',
    getFields: () => [
      patientField(),
      doctorField(),
      { name: 'medication', label: 'Medication', placeholder: 'Drug name and strength', required: true },
      { name: 'dosage', label: 'Dosage', placeholder: 'e.g. 1 Tablet', required: true },
      { name: 'frequency', label: 'Frequency', placeholder: 'e.g. Once daily', required: true },
      { name: 'duration', label: 'Duration', placeholder: 'e.g. 30 days', required: true },
      { name: 'notes', label: 'Instructions', type: 'textarea', placeholder: 'Optional notes' },
    ],
  },
  labReport: {
    title: 'Order Lab Test',
    description: 'Request a laboratory test for a patient',
    submitLabel: 'Order Test',
    successMessage: 'Lab test ordered successfully',
    permission: 'emr.create',
    getFields: () => [
      patientField(),
      doctorField(),
      { name: 'test', label: 'Test Name', placeholder: 'e.g. Complete Blood Count', required: true },
      {
        name: 'priority',
        label: 'Priority',
        type: 'select',
        options: ['Routine', 'Urgent', 'STAT'],
        required: true,
      },
      { name: 'notes', label: 'Clinical Notes', type: 'textarea', placeholder: 'Reason for test' },
    ],
  },
  diagnosis: {
    title: 'Log Diagnosis',
    description: 'Record a diagnosis on the patient chart',
    submitLabel: 'Log Diagnosis',
    successMessage: 'Diagnosis logged to patient record',
    permission: 'clinic.update',
    getFields: () => [
      patientField(),
      doctorField(),
      { name: 'code', label: 'ICD Code', placeholder: 'e.g. I10', required: true },
      { name: 'term', label: 'Diagnosis Term', placeholder: 'Condition name', required: true },
      {
        name: 'category',
        label: 'Category',
        type: 'select',
        options: ['Cardiovascular', 'Endocrine', 'Oncology', 'Orthopedics', 'Other'],
        required: true,
      },
      {
        name: 'severity',
        label: 'Severity',
        type: 'select',
        options: ['Acute', 'Chronic', 'Resolved'],
        required: true,
      },
      { name: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Clinical context' },
    ],
  },
  clinicalNote: {
    title: 'New SOAP Note',
    description: 'Document consultation findings and plan',
    submitLabel: 'Save Note',
    successMessage: 'SOAP note saved successfully',
    permission: 'clinic.create',
    getFields: () => [
      patientField(),
      doctorField(),
      {
        name: 'noteType',
        label: 'Note Type',
        type: 'select',
        options: ['SOAP', 'Progress', 'Discharge', 'Consultation'],
        required: true,
      },
      { name: 'content', label: 'Note Content', type: 'textarea', placeholder: 'Subjective, objective, assessment, plan…', required: true },
    ],
  },
  consultation: {
    title: 'New Consultation',
    description: 'Start a new patient consultation record',
    submitLabel: 'Start Consultation',
    successMessage: 'Consultation record created',
    permission: 'clinic.create',
    getFields: () => [
      patientField(),
      doctorField(),
      { name: 'chiefComplaint', label: 'Chief Complaint', type: 'textarea', placeholder: 'Primary reason for visit', required: true },
      { name: 'notes', label: 'Initial Notes', type: 'textarea', placeholder: 'Optional observations' },
    ],
  },
  medication: {
    title: 'Add Medication',
    description: 'Add a new item to pharmacy inventory',
    submitLabel: 'Add Medication',
    successMessage: 'Medication added to inventory',
    permission: 'pharmacy.create',
    getFields: () => [
      { name: 'name', label: 'Medication Name', placeholder: 'e.g. Amoxicillin 500mg', required: true },
      { name: 'category', label: 'Category', placeholder: 'e.g. Antibiotic', required: true },
      { name: 'stock', label: 'Stock Quantity', type: 'number', placeholder: '1000', required: true },
      { name: 'minStock', label: 'Minimum Stock', type: 'number', placeholder: '200', required: true },
      { name: 'unit', label: 'Unit', placeholder: 'Tablets, Vials, Boxes', required: true },
      { name: 'price', label: 'Unit Price ($)', type: 'number', placeholder: '0.45', required: true },
    ],
  },
  purchaseOrder: {
    title: 'Create Purchase Order',
    description: 'Order stock from a supplier',
    submitLabel: 'Create Order',
    successMessage: 'Purchase order created',
    permission: 'pharmacy.create',
    getFields: () => [
      { name: 'supplier', label: 'Supplier', placeholder: 'Supplier name', required: true },
      { name: 'items', label: 'Items', type: 'textarea', placeholder: 'Medications and quantities', required: true },
      { name: 'amount', label: 'Total Amount ($)', type: 'number', placeholder: '0.00', required: true },
      { name: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Delivery instructions' },
    ],
  },
  pharmacySale: {
    title: 'New Payment',
    description: 'Record a pharmacy payment or dispensing',
    submitLabel: 'Record Payment',
    successMessage: 'Payment recorded successfully',
    permission: 'pharmacy.create',
    getInitialValues: () => ({
      date: todayISO(),
      payment: 'Cash',
      status: 'Completed',
    }),
    getFields: () => [
      patientField(false),
      { name: 'medication', label: 'Medication', placeholder: 'Medication dispensed', required: true },
      { name: 'quantity', label: 'Quantity', type: 'number', placeholder: '1', required: true },
      { name: 'amount', label: 'Amount ($)', type: 'number', placeholder: '0.00', required: true },
      { name: 'date', label: 'Date', type: 'date', required: true },
      {
        name: 'payment',
        label: 'Payment',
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
    ],
  },
  supplier: {
    title: 'Register Supplier',
    description: 'Add a pharmacy supplier',
    submitLabel: 'Register Supplier',
    successMessage: 'Supplier registered successfully',
    permission: 'pharmacy.update',
    getFields: () => [
      { name: 'name', label: 'Supplier Name', placeholder: 'Company name', required: true },
      { name: 'contact', label: 'Contact Person', placeholder: 'Primary contact', required: true },
      { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+1 555-0000', required: true },
      { name: 'email', label: 'Email', type: 'email', placeholder: 'supplier@email.com' },
      { name: 'address', label: 'Address', type: 'textarea', placeholder: 'Business address' },
    ],
  },
  stockAdjustment: {
    title: 'Record Batch Adjustment',
    description: 'Adjust inventory batch quantities',
    submitLabel: 'Record Adjustment',
    successMessage: 'Batch adjustment recorded',
    permission: 'pharmacy.update',
    getFields: () => [
      { name: 'medication', label: 'Medication', placeholder: 'Medication name', required: true },
      { name: 'batch', label: 'Batch Number', placeholder: 'Batch ID', required: true },
      {
        name: 'adjustment',
        label: 'Adjustment Type',
        type: 'select',
        options: ['Add Stock', 'Remove Stock', 'Expired', 'Damaged'],
        required: true,
      },
      { name: 'quantity', label: 'Quantity', type: 'number', placeholder: '0', required: true },
      { name: 'reason', label: 'Reason', type: 'textarea', placeholder: 'Reason for adjustment' },
    ],
  },
  invoice: {
    title: 'Generate Invoice',
    description: 'Bill patient after consultation or services',
    submitLabel: 'Generate Invoice',
    successMessage: 'Invoice generated — record payment when ready',
    permission: 'billing.create',
    getFields: () => [
      patientField(),
      doctorField(false),
      {
        name: 'source',
        label: 'Bill Source',
        type: 'select',
        options: ['Consultation', 'Lab', 'Admission', 'Surgery', 'Other'],
        required: true,
      },
      { name: 'amount', label: 'Total Amount ($)', type: 'number', placeholder: 'Uses doctor fee if blank', required: false },
      { name: 'description', label: 'Services Billed', type: 'textarea', placeholder: 'e.g. Cardiac consultation + ECG', required: true },
    ],
    validate: (values) => {
      const amount = Number(values.amount);
      if (amount > 0) return null;
      if (values.doctor) return null;
      return 'Enter an amount or select a doctor for auto fee';
    },
  },
  payment: {
    title: 'Record Payment',
    description: 'Collect payment against an invoice',
    submitLabel: 'Record Payment',
    successMessage: 'Payment recorded successfully',
    permission: 'billing.update',
    getInitialValues: () => ({
      date: todayISO(),
      method: 'Cash',
      status: 'Completed',
    }),
    getFields: () => {
      const openInvoices =
        typeof window !== 'undefined'
          ? getOpenInvoices().map(
              (i) => `${i.id} — ${i.patientName} (${formatCurrency(i.total)})`,
            )
          : ['INV-2026-001 — Eleanor Whitfield ($1,080.00)'];
      return [
        patientField(),
        {
          name: 'invoiceRef',
          label: 'Invoice',
          type: 'select',
          options: ['— None —', ...openInvoices],
          required: false,
        },
        { name: 'amount', label: 'Amount Received ($)', type: 'number', placeholder: '0.00', required: true },
        {
          name: 'method',
          label: 'Payment Method',
          type: 'select',
          options: ['Credit Card', 'Cash', 'Insurance EFT', 'Bank Transfer'],
          required: true,
        },
        { name: 'date', label: 'Date', type: 'date', required: true },
        {
          name: 'status',
          label: 'Status',
          type: 'select',
          options: ['Completed', 'Pending', 'Reconciled'],
          required: true,
        },
        { name: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Optional reference' },
      ];
    },
  },
  doctorSchedule: {
    title: 'Schedule Shift',
    description: 'Assign a physician duty shift',
    submitLabel: 'Schedule Shift',
    successMessage: 'Shift scheduled successfully',
    permission: 'doctors.update',
    getFields: () => [
      doctorField(),
      {
        name: 'day',
        label: 'Day',
        type: 'select',
        options: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        required: true,
      },
      { name: 'startTime', label: 'Start Time', placeholder: '08:00', required: true },
      { name: 'endTime', label: 'End Time', placeholder: '16:00', required: true },
      {
        name: 'status',
        label: 'Status',
        type: 'select',
        options: ['On Duty', 'On Call', 'Off Duty', 'Leave'],
        required: true,
      },
      { name: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Optional details' },
    ],
  },
  queueToken: {
    title: 'Generate Queue Token',
    description: 'Add a walk-in patient to today\'s queue',
    submitLabel: 'Generate Token',
    successMessage: 'OPD token generated successfully',
    permission: 'appointments.update',
    getFields: () => [
      patientField(),
      doctorField(),
      { name: 'department', label: 'Department', placeholder: 'e.g. Cardiology', required: true },
    ],
  },
  admission: {
    title: 'New Admission',
    description: 'Admit a patient to inpatient care',
    submitLabel: 'Admit Patient',
    successMessage: 'Patient admitted successfully',
    permission: 'patients.update',
    getFields: () => [
      patientField(),
      doctorField(),
      { name: 'ward', label: 'Ward', placeholder: 'e.g. Cardiology', required: true },
      { name: 'room', label: 'Room / Bed', placeholder: 'e.g. 305-A B2', required: true },
      {
        name: 'condition',
        label: 'Condition',
        type: 'select',
        options: ['Stable', 'Critical', 'Observation'],
        required: true,
      },
    ],
  },
  immunization: {
    title: 'Administer Vaccine',
    description: 'Record a vaccination event',
    submitLabel: 'Record Vaccine',
    successMessage: 'Vaccination administered and recorded',
    permission: 'emr.create',
    getFields: () => [
      patientField(),
      doctorField(),
      { name: 'vaccine', label: 'Vaccine', placeholder: 'e.g. Influenza', required: true },
      { name: 'dose', label: 'Dose', placeholder: 'e.g. 0.5ml', required: true },
      { name: 'site', label: 'Administration Site', placeholder: 'Left deltoid' },
    ],
  },
  treatmentPlan: {
    title: 'Create Treatment Plan',
    description: 'Define goals and care plan for a patient',
    submitLabel: 'Create Plan',
    successMessage: 'Treatment plan created successfully',
    permission: 'emr.create',
    getFields: () => [
      patientField(),
      doctorField(),
      { name: 'diagnosis', label: 'Primary Diagnosis', placeholder: 'Condition being treated', required: true },
      { name: 'goal', label: 'Treatment Goal', type: 'textarea', placeholder: 'Measurable outcome', required: true },
      { name: 'reviewDate', label: 'Next Review', type: 'date', required: true },
    ],
  },
  allergy: {
    title: 'Log Allergy',
    description: 'Record a patient allergy or adverse reaction',
    submitLabel: 'Log Allergy',
    successMessage: 'Allergy recorded on patient chart',
    permission: 'emr.create',
    getFields: () => [
      patientField(),
      { name: 'allergen', label: 'Allergen', placeholder: 'e.g. Penicillin', required: true },
      {
        name: 'severity',
        label: 'Severity',
        type: 'select',
        options: ['Mild', 'Moderate', 'Severe', 'Life-threatening'],
        required: true,
      },
      { name: 'reaction', label: 'Reaction', type: 'textarea', placeholder: 'Symptoms observed' },
    ],
  },
  department: {
    title: 'Add Department',
    description: 'Register a hospital department',
    submitLabel: 'Add Department',
    successMessage: 'Department added successfully',
    permission: 'users.create',
    getFields: () => [
      { name: 'name', label: 'Department Name', placeholder: 'e.g. Cardiology', required: true },
      { name: 'head', label: 'Head of Department', placeholder: 'Dr. name', required: true },
      { name: 'floor', label: 'Floor / Location', placeholder: 'e.g. Floor 3' },
      { name: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Optional details' },
    ],
  },
  staffMember: {
    title: 'Add Staff Member',
    description: 'Register a non-physician staff member',
    submitLabel: 'Add Staff',
    successMessage: 'Staff member added successfully',
    permission: 'users.create',
    getFields: () => [
      { name: 'name', label: 'Full Name', placeholder: 'Staff name', required: true },
      { name: 'role', label: 'Job Title', placeholder: 'e.g. Nurse', required: true },
      { name: 'department', label: 'Department', placeholder: 'Assigned department', required: true },
      { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+1 555-0000' },
      { name: 'email', label: 'Email', type: 'email', placeholder: 'staff@medixa.com' },
    ],
  },
  insuranceClaim: {
    title: 'Submit Insurance Claim',
    description: 'File an insurance claim for a patient',
    submitLabel: 'Submit Claim',
    successMessage: 'Insurance claim submitted',
    permission: 'billing.create',
    getFields: () => [
      patientField(),
      { name: 'provider', label: 'Insurance Provider', placeholder: 'e.g. BlueCross', required: true },
      { name: 'policyId', label: 'Policy ID', placeholder: 'Policy number', required: true },
      { name: 'amount', label: 'Claim Amount ($)', type: 'number', placeholder: '0.00', required: true },
      { name: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Claim details' },
    ],
  },
  asset: {
    title: 'Register Asset',
    description: 'Add hospital equipment or asset',
    submitLabel: 'Register Asset',
    successMessage: 'Asset registered successfully',
    permission: 'billing.create',
    getFields: () => [
      { name: 'name', label: 'Asset Name', placeholder: 'Equipment name', required: true },
      { name: 'category', label: 'Category', placeholder: 'e.g. Imaging', required: true },
      { name: 'value', label: 'Value ($)', type: 'number', placeholder: '0.00', required: true },
      { name: 'location', label: 'Location', placeholder: 'Department or room' },
    ],
  },
  bloodUnit: {
    title: 'Register Blood Unit',
    description: 'Log a blood bank inventory unit',
    submitLabel: 'Register Unit',
    successMessage: 'Blood unit registered',
    permission: 'emr.create',
    getFields: () => [
      { name: 'bloodType', label: 'Blood Type', type: 'select', options: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'], required: true },
      { name: 'units', label: 'Units', type: 'number', placeholder: '1', required: true },
      { name: 'expiry', label: 'Expiry Date', type: 'date', required: true },
      { name: 'donorId', label: 'Donor / Batch ID', placeholder: 'Reference ID' },
    ],
  },
  radiologyOrder: {
    title: 'Order Imaging',
    description: 'Request radiology or imaging study',
    submitLabel: 'Order Study',
    successMessage: 'Imaging order placed',
    permission: 'emr.create',
    getFields: () => [
      patientField(),
      doctorField(),
      { name: 'study', label: 'Study Type', placeholder: 'e.g. Chest X-Ray', required: true },
      {
        name: 'priority',
        label: 'Priority',
        type: 'select',
        options: ['Routine', 'Urgent', 'STAT'],
        required: true,
      },
      { name: 'notes', label: 'Clinical Indication', type: 'textarea', placeholder: 'Reason for imaging' },
    ],
  },
  otBooking: {
    title: 'Schedule Surgery',
    description: 'Book an operation theatre slot',
    submitLabel: 'Schedule Surgery',
    successMessage: 'Surgery scheduled in OT',
    permission: 'clinic.create',
    getFields: () => [
      patientField(),
      doctorField(),
      { name: 'procedure', label: 'Procedure', placeholder: 'Surgery name', required: true },
      { name: 'theatre', label: 'Operation Theatre', placeholder: 'OT-01', required: true },
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'time', label: 'Start Time', placeholder: '08:00', required: true },
    ],
  },
  ambulanceDispatch: {
    title: 'Dispatch Ambulance',
    description: 'Log an ambulance dispatch request',
    submitLabel: 'Dispatch',
    successMessage: 'Ambulance dispatched',
    permission: 'patients.create',
    getFields: () => [
      { name: 'patient', label: 'Patient / Caller', placeholder: 'Name', required: true },
      { name: 'location', label: 'Pickup Location', placeholder: 'Address', required: true },
      { name: 'priority', label: 'Priority', type: 'select', options: ['Normal', 'Urgent', 'Emergency'], required: true },
      { name: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Situation details' },
    ],
  },
  virtualAppointment: {
    title: 'Schedule Virtual Visit',
    description: 'Book a telemedicine appointment',
    submitLabel: 'Schedule Visit',
    successMessage: 'Virtual appointment scheduled',
    permission: 'appointments.create',
    getFields: () => [
      patientField(),
      doctorField(),
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'time', label: 'Time', placeholder: '09:30', required: true },
      { name: 'reason', label: 'Visit Reason', type: 'textarea', placeholder: 'Purpose of visit' },
    ],
  },
  journalEntry: {
    title: 'New Journal Entry',
    description: 'Record an accounting journal entry',
    submitLabel: 'Post Entry',
    successMessage: 'Journal entry posted',
    permission: 'billing.create',
    getFields: () => [
      { name: 'account', label: 'Account', placeholder: 'Account name', required: true },
      { name: 'debit', label: 'Debit ($)', type: 'number', placeholder: '0.00' },
      { name: 'credit', label: 'Credit ($)', type: 'number', placeholder: '0.00' },
      { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Entry description', required: true },
    ],
  },
  procurementRequest: {
    title: 'Create Procurement Request',
    description: 'Request supplies or equipment purchase',
    submitLabel: 'Submit Request',
    successMessage: 'Procurement request submitted',
    permission: 'billing.create',
    getFields: () => [
      { name: 'item', label: 'Item / Service', placeholder: 'What to procure', required: true },
      { name: 'quantity', label: 'Quantity', type: 'number', placeholder: '1', required: true },
      { name: 'department', label: 'Requesting Department', placeholder: 'Department', required: true },
      { name: 'justification', label: 'Justification', type: 'textarea', placeholder: 'Business need' },
    ],
  },
  consultationRoom: {
    title: 'Add Consultation Room',
    description: 'Register a consultation room',
    submitLabel: 'Add Room',
    successMessage: 'Room added successfully',
    permission: 'clinic.create',
    getFields: () => [
      { name: 'roomNum', label: 'Room Number', placeholder: 'Room 101', required: true },
      { name: 'department', label: 'Department', placeholder: 'e.g. Cardiology', required: true },
      doctorField(false),
      {
        name: 'status',
        label: 'Status',
        type: 'select',
        options: ['Available', 'Occupied', 'Maintenance'],
        required: true,
      },
    ],
  },
} as const satisfies Record<string, FormPresetConfig>;

export type FormPresetId = keyof typeof FORM_PRESETS;

export function getFormPreset(id: FormPresetId): FormPresetConfig {
  return FORM_PRESETS[id];
}
