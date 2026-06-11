import type {
  Appointment,
  ConsultationRecord,
  DiagnosisRecord,
  Doctor,
  Invoice,
  LabReportRecord,
  MedicalHistoryRecord,
  MedicineInventory,
  Notification,
  Patient,
  PaymentRecord,
  PharmacySale,
  PrescriptionRecord,
  RevenueData,
  Role,
  SupplierRecord,
  TreatmentNote,
  User,
} from './types';

/** Sample patients */
export const mockPatients: Patient[] = [
  {
    id: 'PAT-001',
    name: 'John',
    email: 'john@email.com',
    phone: '+91 98765 11101',
    dateOfBirth: '1992-03-15',
    gender: 'Male',
    bloodGroup: 'O+',
    address: '12 Main Street, Bangalore',
    status: 'Active',
    admissionDate: '2026-06-01',
    department: 'General Medicine',
    assignedDoctor: 'Dr. Vijay',
    medicalRecordNumber: 'MRN-001',
    emergencyContact: { name: 'Ajay', relation: 'Brother', phone: '+91 98765 11102' },
    allergies: [],
    conditions: [],
  },
  {
    id: 'PAT-002',
    name: 'Divya',
    email: 'divya@email.com',
    phone: '+91 98765 11103',
    dateOfBirth: '1995-07-22',
    gender: 'Female',
    bloodGroup: 'B+',
    address: '45 Park Avenue, Chennai',
    status: 'Active',
    admissionDate: '2026-06-05',
    department: 'General Medicine',
    assignedDoctor: 'Dr. Ajay',
    medicalRecordNumber: 'MRN-002',
    emergencyContact: { name: 'Vijay', relation: 'Spouse', phone: '+91 98765 11104' },
    allergies: ['Penicillin'],
    conditions: [],
  },
];

export const mockDoctors: Doctor[] = [
  {
    id: 'DOC-001',
    name: 'Dr. Vijay',
    email: 'vijay@medixa.com',
    phone: '+91 98765 10001',
    specialization: 'General Medicine',
    department: 'General Medicine',
    status: 'Available',
    experience: 10,
    qualification: 'MBBS, MD',
    rating: 4.8,
    totalPatients: 200,
    joinDate: '2019-01-15',
    consultationFee: 500,
    schedule: [
      { day: 'Mon', startTime: '09:00', endTime: '17:00', isAvailable: true },
      { day: 'Wed', startTime: '09:00', endTime: '13:00', isAvailable: true },
    ],
  },
  {
    id: 'DOC-002',
    name: 'Dr. Ajay',
    email: 'ajay@medixa.com',
    phone: '+91 98765 10002',
    specialization: 'General Medicine',
    department: 'General Medicine',
    status: 'Available',
    experience: 8,
    qualification: 'MBBS',
    rating: 4.6,
    totalPatients: 150,
    joinDate: '2020-06-01',
    consultationFee: 450,
    schedule: [
      { day: 'Tue', startTime: '10:00', endTime: '18:00', isAvailable: true },
      { day: 'Thu', startTime: '10:00', endTime: '18:00', isAvailable: true },
    ],
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: 'APT-001',
    patientId: 'PAT-001',
    patientName: 'John',
    doctorId: 'DOC-001',
    doctorName: 'Dr. Vijay',
    department: 'General Medicine',
    date: '2026-06-09',
    time: '09:00',
    duration: 30,
    type: 'Consultation',
    status: 'Scheduled',
    priority: 'Normal',
  },
  {
    id: 'APT-002',
    patientId: 'PAT-002',
    patientName: 'Divya',
    doctorId: 'DOC-002',
    doctorName: 'Dr. Ajay',
    department: 'General Medicine',
    date: '2026-06-09',
    time: '10:30',
    duration: 30,
    type: 'Consultation',
    status: 'In Progress',
    priority: 'Normal',
  },
];

export const mockInvoices: Invoice[] = [
  {
    id: 'INV-001',
    patientId: 'PAT-001',
    patientName: 'John',
    date: '2026-06-01',
    dueDate: '2026-07-01',
    items: [{ description: 'Consultation', quantity: 1, unitPrice: 500, total: 500, category: 'Consultation' }],
    subtotal: 500,
    tax: 0,
    discount: 0,
    total: 500,
    status: 'Paid',
  },
  {
    id: 'INV-002',
    patientId: 'PAT-002',
    patientName: 'Divya',
    date: '2026-06-05',
    dueDate: '2026-07-05',
    items: [{ description: 'Consultation', quantity: 1, unitPrice: 450, total: 450, category: 'Consultation' }],
    subtotal: 450,
    tax: 0,
    discount: 0,
    total: 450,
    status: 'Pending',
  },
];

export const mockPayments: PaymentRecord[] = [
  {
    id: 'TXN-9001',
    patientId: 'PAT-001',
    patientName: 'John',
    invoiceId: 'INV-001',
    amount: 500,
    method: 'Cash',
    date: '2026-06-01',
    status: 'Completed',
    notes: 'Paid at reception',
  },
  {
    id: 'TXN-9002',
    patientId: 'PAT-002',
    patientName: 'Divya',
    invoiceId: 'INV-002',
    amount: 200,
    method: 'Cash',
    date: '2026-06-05',
    status: 'Completed',
    notes: 'Partial payment',
  },
];

export const mockPharmacySales: PharmacySale[] = [
  {
    id: 'SAL-001',
    customer: 'John',
    patientId: 'PAT-001',
    prescriptionId: 'RX-001',
    items: 'Paracetamol 500mg x10',
    amount: 20,
    date: '2026-06-09',
    payment: 'Cash',
    status: 'Completed',
  },
  {
    id: 'SAL-002',
    customer: 'Divya',
    patientId: 'PAT-002',
    items: 'Ibuprofen 400mg x10',
    amount: 40,
    date: '2026-06-08',
    payment: 'Card',
    status: 'Completed',
  },
];

export const seedConsultations: ConsultationRecord[] = [
  {
    id: 'CON-001',
    patientName: 'John',
    patientId: 'PAT-001',
    doctorName: 'Dr. Vijay',
    date: '2026-06-01',
    chiefComplaint: 'Headache for 2 days',
    notes: 'Vitals stable',
    status: 'Completed',
  },
  {
    id: 'CON-002',
    patientName: 'Divya',
    patientId: 'PAT-002',
    appointmentId: 'APT-002',
    doctorName: 'Dr. Ajay',
    date: '2026-06-09',
    chiefComplaint: 'Fever and sore throat',
    notes: 'Active visit',
    status: 'In Progress',
  },
];

export const seedDiagnoses: DiagnosisRecord[] = [
  {
    id: 'DIA-001',
    patientName: 'John',
    patientId: 'PAT-001',
    doctorName: 'Dr. Vijay',
    date: '2026-06-01',
    code: 'R51',
    diagnosis: 'Tension headache',
    category: 'General',
    notes: 'Rest advised',
  },
  {
    id: 'DIA-002',
    patientName: 'Divya',
    patientId: 'PAT-002',
    doctorName: 'Dr. Ajay',
    date: '2026-06-05',
    code: 'J02',
    diagnosis: 'Sore throat',
    category: 'General',
    notes: 'Viral pharyngitis',
  },
];

export const seedTreatmentNotes: TreatmentNote[] = [
  {
    id: 'TRT-001',
    patientName: 'John',
    patientId: 'PAT-001',
    doctorName: 'Dr. Vijay',
    date: '2026-06-01',
    content: 'Rest and fluids. Follow up in 1 week.',
  },
  {
    id: 'TRT-002',
    patientName: 'Divya',
    patientId: 'PAT-002',
    doctorName: 'Dr. Ajay',
    date: '2026-06-05',
    content: 'Warm saline gargle, plenty of fluids.',
  },
];

export const seedMedicalHistory: MedicalHistoryRecord[] = [
  {
    id: 'HIS-001',
    patientName: 'John',
    patientId: 'PAT-001',
    date: '2026-06-01',
    condition: 'Seasonal allergies',
    category: 'Past',
    year: '2023',
    notes: 'Mild hay fever',
  },
  {
    id: 'HIS-002',
    patientName: 'Divya',
    patientId: 'PAT-002',
    date: '2026-06-05',
    condition: 'Penicillin allergy',
    category: 'Allergy',
    year: '2020',
    notes: 'Documented reaction',
  },
];

export const seedPrescriptions: PrescriptionRecord[] = [
  {
    id: 'RX-001',
    patientName: 'John',
    patientId: 'PAT-001',
    doctorName: 'Dr. Vijay',
    date: '2026-06-01',
    medication: 'Paracetamol 500mg',
    dosage: '1 tablet',
    frequency: 'Twice daily',
    duration: '5 days',
    notes: 'After meals',
    dispensed: true,
  },
  {
    id: 'RX-002',
    patientName: 'Divya',
    patientId: 'PAT-002',
    doctorName: 'Dr. Ajay',
    date: '2026-06-05',
    medication: 'Ibuprofen 400mg',
    dosage: '1 tablet',
    frequency: 'Twice daily',
    duration: '3 days',
    notes: 'Take with food',
    dispensed: false,
  },
];

export const seedLabReports: LabReportRecord[] = [
  {
    id: 'LAB-001',
    patientName: 'John',
    patientId: 'PAT-001',
    doctorName: 'Dr. Vijay',
    date: '2026-06-01',
    testName: 'Complete Blood Count',
    priority: 'Routine',
    status: 'Completed',
    notes: 'Normal range',
  },
  {
    id: 'LAB-002',
    patientName: 'Divya',
    patientId: 'PAT-002',
    doctorName: 'Dr. Ajay',
    date: '2026-06-05',
    testName: 'Throat Swab',
    priority: 'Routine',
    status: 'Completed',
    notes: 'No bacterial growth',
  },
];

export const seedInventory: MedicineInventory[] = [
  { id: 'MED-001', name: 'Paracetamol 500mg', category: 'Analgesic', stock: 500, minStock: 100, unit: 'Tablets', price: 2 },
  { id: 'MED-002', name: 'Ibuprofen 400mg', category: 'Analgesic', stock: 80, minStock: 100, unit: 'Tablets', price: 4 },
];

export const seedSuppliers: SupplierRecord[] = [
  { id: 'SUP-001', name: 'Vijay Pharma', contact: 'Vijay', phone: '+91 98765 20001', email: 'vijay@pharma.com' },
  { id: 'SUP-002', name: 'Ajay MedSupply', contact: 'Ajay', phone: '+91 98765 20002', email: 'ajay@medsupply.com' },
];

export const mockUsers: User[] = [
  {
    id: 'USR-001',
    name: 'Admin',
    email: 'admin@medixa.com',
    role: 'Super Admin',
    lastLogin: '2026-06-08T09:00:00',
    status: 'Active',
    permissions: ['*'],
  },
  {
    id: 'USR-002',
    name: 'Divya',
    email: 'divya@medixa.com',
    role: 'Receptionist',
    lastLogin: '2026-06-08T08:00:00',
    status: 'Active',
    permissions: [],
  },
];

export const mockRevenueData: RevenueData[] = [
  { month: 'May', revenue: 95000, expenses: 60000, profit: 35000 },
  { month: 'Jun', revenue: 110000, expenses: 65000, profit: 45000 },
];

export const mockNotifications: Notification[] = [
  {
    id: 'N-001',
    title: 'Low Stock',
    message: 'Ibuprofen below minimum level',
    type: 'warning',
    timestamp: '2026-06-08T08:00:00',
    isRead: false,
    source: 'Pharmacy',
  },
  {
    id: 'N-002',
    title: 'Appointment',
    message: 'John has a visit today',
    type: 'info',
    timestamp: '2026-06-08T09:00:00',
    isRead: false,
    source: 'Reception',
  },
];

export const mockActivities = [
  { id: 'A-001', type: 'appointment', title: 'Appointment Booked', description: 'John — consultation with Dr. Vijay', timestamp: '2026-06-08T09:00:00', patient: 'John', priority: 'normal' as const },
  { id: 'A-002', type: 'payment', title: 'Payment Received', description: '₹500 from John — INV-001', timestamp: '2026-06-01T11:00:00', patient: 'John', priority: 'normal' as const },
];

export const mockAuditLogs = [];

export const mockRoles: Role[] = [
  { id: 'ROL-001', name: 'Super Admin', description: 'Full system access', usersCount: 1, createdAt: '2026-01-01', permissions: [] },
  { id: 'ROL-010', name: 'Admin', description: 'Hospital admin — users, doctors, clinical & billing', usersCount: 0, createdAt: '2026-01-01', permissions: [] },
  { id: 'ROL-002', name: 'Doctor', description: 'Encounters, prescriptions (create only), timeline', usersCount: 0, createdAt: '2026-01-01', permissions: [] },
  { id: 'ROL-003', name: 'Nurse', description: 'Patient care, queue, vitals & lab updates', usersCount: 0, createdAt: '2026-01-01', permissions: [] },
  { id: 'ROL-004', name: 'Attender', description: 'Front desk — registration, booking & queue', usersCount: 0, createdAt: '2026-01-01', permissions: [] },
  { id: 'ROL-005', name: 'Receptionist', description: 'Front desk — registration, booking & queue', usersCount: 1, createdAt: '2026-01-01', permissions: [] },
  { id: 'ROL-006', name: 'Billing Staff', description: 'Invoices, payments & reports', usersCount: 0, createdAt: '2026-01-01', permissions: [] },
  { id: 'ROL-007', name: 'Pharmacist', description: 'Dispense prescriptions, inventory & payments', usersCount: 0, createdAt: '2026-01-01', permissions: [] },
  { id: 'ROL-008', name: 'Lab Technician', description: 'Lab orders & result updates', usersCount: 0, createdAt: '2026-01-01', permissions: [] },
  { id: 'ROL-009', name: 'Accountant', description: 'Invoices, payments & reports', usersCount: 0, createdAt: '2026-01-01', permissions: [] },
];

export const mockDepartmentPerformance = [
  { department: 'General Medicine', patients: 80, revenue: 75000, satisfaction: 94, occupancy: 72 },
  { department: 'Pharmacy', patients: 40, revenue: 25000, satisfaction: 92, occupancy: 55 },
];

export const patientTrendsData = [
  { month: 'May', patients: 42 },
  { month: 'Jun', patients: 48 },
];

export const appointmentStatsData = [
  { name: 'Scheduled', value: 12, fill: '#D4AF37' },
  { name: 'Completed', value: 10, fill: '#10B981' },
];
