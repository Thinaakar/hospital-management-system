export type TemplateFieldType = 'string' | 'number' | 'boolean' | 'timestamp' | 'reference';

export type TemplateField = {
  key: string;
  label: string;
  type: TemplateFieldType;
  required?: boolean;
  refTable?: string;
};

export type TemplateTable = {
  key: string;
  label: string;
  order: number;
  fields: TemplateField[];
};

export const appTemplate = {
  key: 'medixa',
  label: 'MEDIXA Hospital Management',
  tables: [
    {
      key: 'users',
      label: 'Users',
      order: 10,
      fields: [
        { key: 'email', label: 'Email', type: 'string', required: true },
        { key: 'name', label: 'Name', type: 'string', required: true },
        { key: 'role', label: 'Role', type: 'string', required: true },
        { key: 'status', label: 'Status', type: 'string', required: true },
      ],
    },
    {
      key: 'patients',
      label: 'Patients',
      order: 20,
      fields: [
        { key: 'name', label: 'Name', type: 'string', required: true },
        { key: 'email', label: 'Email', type: 'string', required: true },
        { key: 'medicalRecordNumber', label: 'MRN', type: 'string', required: true },
        { key: 'status', label: 'Status', type: 'string', required: true },
      ],
    },
    {
      key: 'doctors',
      label: 'Doctors',
      order: 30,
      fields: [
        { key: 'name', label: 'Name', type: 'string', required: true },
        { key: 'email', label: 'Email', type: 'string', required: true },
        { key: 'department', label: 'Department', type: 'string', required: true },
        { key: 'consultationFee', label: 'Fee', type: 'number', required: true },
      ],
    },
    {
      key: 'appointments',
      label: 'Appointments',
      order: 40,
      fields: [
        { key: 'patientId', label: 'Patient', type: 'string', required: true, refTable: 'patients' },
        { key: 'doctorId', label: 'Doctor', type: 'string', required: true, refTable: 'doctors' },
        { key: 'date', label: 'Date', type: 'string', required: true },
        { key: 'status', label: 'Status', type: 'string', required: true },
      ],
    },
    {
      key: 'invoices',
      label: 'Invoices',
      order: 50,
      fields: [
        { key: 'patientId', label: 'Patient', type: 'string', required: true },
        { key: 'total', label: 'Total', type: 'number', required: true },
        { key: 'status', label: 'Status', type: 'string', required: true },
        { key: 'date', label: 'Date', type: 'string', required: true },
      ],
    },
    {
      key: 'payments',
      label: 'Payments',
      order: 60,
      fields: [
        { key: 'patientName', label: 'Patient', type: 'string', required: true },
        { key: 'amount', label: 'Amount', type: 'number', required: true },
        { key: 'invoiceId', label: 'Invoice', type: 'string', refTable: 'invoices' },
      ],
    },
    {
      key: 'pharmacy_sales',
      label: 'Pharmacy Payments',
      order: 70,
      fields: [
        { key: 'customer', label: 'Customer', type: 'string', required: true },
        { key: 'amount', label: 'Amount', type: 'number', required: true },
        { key: 'date', label: 'Date', type: 'string', required: true },
      ],
    },
    {
      key: 'consultations',
      label: 'Consultations',
      order: 80,
      fields: [
        { key: 'patientName', label: 'Patient', type: 'string', required: true },
        { key: 'doctorName', label: 'Doctor', type: 'string', required: true },
        { key: 'appointmentId', label: 'Appointment', type: 'string', refTable: 'appointments' },
        { key: 'status', label: 'Status', type: 'string', required: true },
      ],
    },
    {
      key: 'diagnoses',
      label: 'Diagnoses',
      order: 90,
      fields: [
        { key: 'patientName', label: 'Patient', type: 'string', required: true },
        { key: 'diagnosis', label: 'Diagnosis', type: 'string', required: true },
        { key: 'code', label: 'ICD Code', type: 'string', required: true },
      ],
    },
    {
      key: 'treatment_notes',
      label: 'Treatment Notes',
      order: 100,
      fields: [
        { key: 'patientName', label: 'Patient', type: 'string', required: true },
        { key: 'doctorName', label: 'Doctor', type: 'string', required: true },
        { key: 'content', label: 'Content', type: 'string', required: true },
      ],
    },
    {
      key: 'medical_history',
      label: 'Medical History',
      order: 110,
      fields: [
        { key: 'patientName', label: 'Patient', type: 'string', required: true },
        { key: 'condition', label: 'Condition', type: 'string', required: true },
      ],
    },
    {
      key: 'prescriptions',
      label: 'Prescriptions',
      order: 120,
      fields: [
        { key: 'patientName', label: 'Patient', type: 'string', required: true },
        { key: 'medication', label: 'Medication', type: 'string', required: true },
        { key: 'dispensed', label: 'Dispensed', type: 'boolean' },
        { key: 'received', label: 'Received at pharmacy', type: 'boolean' },
      ],
    },
    {
      key: 'lab_reports',
      label: 'Lab Reports',
      order: 130,
      fields: [
        { key: 'patientName', label: 'Patient', type: 'string', required: true },
        { key: 'testName', label: 'Test', type: 'string', required: true },
        { key: 'status', label: 'Status', type: 'string', required: true },
      ],
    },
    {
      key: 'inventory',
      label: 'Medicine Inventory',
      order: 140,
      fields: [
        { key: 'name', label: 'Name', type: 'string', required: true },
        { key: 'stock', label: 'Stock', type: 'number', required: true },
        { key: 'minStock', label: 'Min Stock', type: 'number', required: true },
      ],
    },
    {
      key: 'suppliers',
      label: 'Suppliers',
      order: 150,
      fields: [
        { key: 'name', label: 'Name', type: 'string', required: true },
        { key: 'phone', label: 'Phone', type: 'string', required: true },
      ],
    },
    {
      key: 'app_state',
      label: 'App State',
      order: 160,
      fields: [{ key: 'payload', label: 'Payload', type: 'string', required: true }],
    },
  ],
} as const;
