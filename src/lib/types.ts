/* ─────────────────────────────────────────────
   MEDIXA — Core Type Definitions
   ───────────────────────────────────────────── */

// ── Patient Types ──
export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
  address: string;
  avatar?: string;
  status: PatientStatus;
  admissionDate: string;
  department: string;
  assignedDoctor: string;
  insuranceProvider?: string;
  insuranceId?: string;
  medicalRecordNumber: string;
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
  vitals?: VitalSigns;
  allergies: string[];
  conditions: string[];
}

export type PatientStatus = 'Active' | 'Admitted' | 'Discharged' | 'Critical' | 'Outpatient';

export interface VitalSigns {
  bloodPressure: string;
  heartRate: number;
  temperature: number;
  oxygenSaturation: number;
  respiratoryRate: number;
  lastUpdated: string;
}

// ── Doctor Types ──
export interface Doctor {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialization: string;
  department: string;
  avatar?: string;
  status: DoctorStatus;
  experience: number;
  qualification: string;
  rating: number;
  totalPatients: number;
  joinDate: string;
  schedule: DoctorSchedule[];
  consultationFee: number;
}

export type DoctorStatus = 'Available' | 'In Surgery' | 'On Leave' | 'Busy' | 'Off Duty';

export interface DoctorSchedule {
  day: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

// ── Appointment Types ──
export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  time: string;
  duration: number;
  type: AppointmentType;
  status: AppointmentStatus;
  notes?: string;
  priority: 'Low' | 'Normal' | 'High' | 'Urgent';
}

export type AppointmentType = 'Consultation' | 'Follow-up' | 'Surgery' | 'Emergency' | 'Lab Test' | 'Radiology';
export type AppointmentStatus = 'Scheduled' | 'Confirmed' | 'In Progress' | 'Completed' | 'Cancelled' | 'No Show';

// ── Department Types ──
export interface Department {
  id: string;
  name: string;
  head: string;
  totalDoctors: number;
  totalStaff: number;
  floor: string;
  status: 'Active' | 'Inactive';
  occupancy: number;
  revenue: number;
}

// ── Bed Management ──
export interface Bed {
  id: string;
  ward: string;
  roomNumber: string;
  bedNumber: string;
  status: BedStatus;
  patientId?: string;
  patientName?: string;
  type: 'General' | 'ICU' | 'Private' | 'Semi-Private' | 'Emergency';
}

export type BedStatus = 'Available' | 'Occupied' | 'Maintenance' | 'Reserved';

// ── Finance Types ──
export interface Invoice {
  id: string;
  patientId: string;
  patientName: string;
  appointmentId?: string;
  date: string;
  dueDate: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  status: InvoiceStatus;
  paymentMethod?: string;
  insuranceClaim?: InsuranceClaim;
}

export type InvoiceStatus = 'Paid' | 'Pending' | 'Overdue' | 'Partially Paid' | 'Cancelled';

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
  category: string;
}

export interface InsuranceClaim {
  id: string;
  provider: string;
  policyNumber: string;
  claimAmount: number;
  approvedAmount: number;
  status: 'Submitted' | 'Under Review' | 'Approved' | 'Rejected' | 'Settled';
  submittedDate: string;
  resolvedDate?: string;
}

export type InvoiceSource = 'Consultation' | 'Lab' | 'Admission' | 'Surgery' | 'Other';

export interface PaymentRecord {
  id: string;
  patientId?: string;
  patientName: string;
  invoiceId?: string;
  amount: number;
  method: 'Credit Card' | 'Cash' | 'Insurance EFT' | 'Bank Transfer';
  date: string;
  status: 'Completed' | 'Pending' | 'Reconciled';
  notes?: string;
}

export interface PharmacySale {
  id: string;
  customer: string;
  patientId?: string;
  prescriptionId?: string;
  appointmentId?: string;
  items: string;
  amount: number;
  date: string;
  payment: 'Cash' | 'Card' | 'Insurance';
  status: 'Completed' | 'Pending' | 'Refunded';
}

// ── Clinical & Pharmacy Records ──
export interface ConsultationRecord {
  id: string;
  patientName: string;
  patientId?: string;
  appointmentId?: string;
  doctorName: string;
  date: string;
  chiefComplaint: string;
  notes?: string;
  status: 'Scheduled' | 'In Progress' | 'Completed';
}

export interface DiagnosisRecord {
  id: string;
  patientName: string;
  patientId?: string;
  appointmentId?: string;
  doctorName: string;
  date: string;
  code: string;
  diagnosis: string;
  category: string;
  notes?: string;
}

export interface TreatmentNote {
  id: string;
  patientName: string;
  patientId?: string;
  appointmentId?: string;
  doctorName: string;
  date: string;
  content: string;
}

export interface MedicalHistoryRecord {
  id: string;
  patientName: string;
  patientId?: string;
  date: string;
  condition: string;
  category: string;
  year?: string;
  notes?: string;
}

export interface PrescriptionRecord {
  id: string;
  patientName: string;
  patientId?: string;
  appointmentId?: string;
  doctorName: string;
  date: string;
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  notes?: string;
  received?: boolean;
  dispensed?: boolean;
}

export interface LabReportRecord {
  id: string;
  patientName: string;
  patientId?: string;
  appointmentId?: string;
  doctorName: string;
  date: string;
  testName: string;
  priority: string;
  status: 'Ordered' | 'In Progress' | 'Completed';
  notes?: string;
}

export interface MedicineInventory {
  id: string;
  name: string;
  category: string;
  stock: number;
  minStock: number;
  unit: string;
  price: number;
}

export interface SupplierRecord {
  id: string;
  name: string;
  contact: string;
  phone: string;
  email?: string;
  address?: string;
}

export interface TimelineEvent {
  id: string;
  patientName: string;
  patientId?: string;
  date: string;
  type: string;
  title: string;
  description: string;
}

/** One patient visit — all clinical records grouped into a single row. */
export interface PatientVisitSummary {
  id: string;
  appointmentId?: string;
  patientName: string;
  patientId?: string;
  date: string;
  doctorName?: string;
  consultations: ConsultationRecord[];
  diagnoses: DiagnosisRecord[];
  treatmentNotes: TreatmentNote[];
  prescriptions: PrescriptionRecord[];
  labReports: LabReportRecord[];
}

// ── Staff Types ──
export interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  avatar?: string;
  status: 'Active' | 'On Leave' | 'Inactive';
  joinDate: string;
  shift: 'Morning' | 'Evening' | 'Night' | 'Rotating';
}

// ── Notification Types ──
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  isRead: boolean;
  actionUrl?: string;
  source: string;
}

// ── Audit Log Types ──
export interface AuditLog {
  id: string;
  action: string;
  description: string;
  userId: string;
  userName: string;
  timestamp: string;
  module: string;
  ipAddress: string;
  changes?: Record<string, { before: string; after: string }>;
}

// ── Analytics Types ──
export interface KPIData {
  label: string;
  value: number;
  previousValue: number;
  change: number;
  changeType: 'increase' | 'decrease' | 'neutral';
  icon: string;
  prefix?: string;
  suffix?: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  value2?: number;
  fill?: string;
}

export interface RevenueData {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

export interface DepartmentPerformance {
  department: string;
  patients: number;
  revenue: number;
  satisfaction: number;
  occupancy: number;
}

// ── Navigation Types ──
export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
  children?: NavSubItem[];
}

export interface NavSubItem {
  label: string;
  href: string;
  badge?: number;
}

// ── User & Auth Types ──
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  lastLogin: string;
  status: 'Active' | 'Inactive' | 'Suspended';
  permissions: string[];
}

export type UserRole =
  | 'Super Admin'
  | 'Admin'
  | 'Doctor'
  | 'Nurse'
  | 'Receptionist'
  | 'Attender'
  | 'Lab Technician'
  | 'Pharmacist'
  | 'Accountant'
  | 'Billing Staff';

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  usersCount: number;
  createdAt: string;
}

export interface Permission {
  id: string;
  module: string;
  action: 'create' | 'read' | 'update' | 'delete';
  description: string;
}

// ── Activity Feed ──
export interface ActivityItem {
  id: string;
  type: 'admission' | 'discharge' | 'appointment' | 'emergency' | 'lab_result' | 'prescription' | 'payment';
  title: string;
  description: string;
  timestamp: string;
  patient?: string;
  doctor?: string;
  department?: string;
  priority?: 'low' | 'normal' | 'high' | 'critical';
}
