import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const userCreateSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.string().min(1),
  department: z.string().optional(),
  status: z.enum(['Active', 'Inactive', 'Suspended']).optional(),
});

export const userUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email().optional(),
  password: z.string().min(8).optional(),
  role: z.string().min(1).optional(),
  department: z.string().optional(),
  status: z.enum(['Active', 'Inactive', 'Suspended']).optional(),
});

export const passwordUpdateSchema = z.object({
  password: z.string().min(8),
});

export const patientCreateSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(1),
  dateOfBirth: z.string().min(1),
  gender: z.enum(['Male', 'Female', 'Other']),
  bloodGroup: z.string().min(1),
  address: z.string().min(1),
  department: z.string().min(1),
  assignedDoctor: z.string().min(1),
  status: z.enum(['Active', 'Admitted', 'Discharged', 'Critical', 'Outpatient']),
});

export const patientUpdateSchema = patientCreateSchema.partial();

export const doctorCreateSchema = z.object({
  name: z.string().min(1),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  specialization: z.string().min(1),
  department: z.string().min(1),
  experience: z.number().optional(),
  qualification: z.string().optional(),
  consultationFee: z.number().optional(),
  status: z.enum(['Available', 'In Surgery', 'On Leave', 'Busy', 'Off Duty']).optional(),
});

export const doctorUpdateSchema = doctorCreateSchema.partial();

export const appointmentCreateSchema = z.object({
  patientId: z.string().min(1),
  patientName: z.string().min(1),
  doctorId: z.string().min(1),
  doctorName: z.string().min(1),
  department: z.string().min(1),
  date: z.string().min(1),
  time: z.string().min(1),
  duration: z.union([z.number(), z.string()]),
  type: z.string().min(1),
  priority: z.string().min(1),
  notes: z.string().optional(),
});

export const appointmentStatusSchema = z.object({
  status: z.enum(['Scheduled', 'Confirmed', 'In Progress', 'Completed', 'Cancelled', 'No Show']),
});

export const clinicalEncounterSchema = z.object({
  chiefComplaint: z.string().min(1),
  consultationNotes: z.string().optional(),
  treatmentContent: z.string().optional(),
  labTests: z.array(z.string()).optional(),
  labPriority: z.string().optional(),
  labNotes: z.string().optional(),
  customLabTest: z.string().optional(),
});

export const invoiceCreateSchema = z.object({
  patientName: z.string().min(1),
  doctorName: z.string().optional(),
  amount: z.number().optional(),
  description: z.string().min(1),
  source: z.string().optional(),
  appointmentId: z.string().optional(),
});

export const paymentCreateSchema = z.object({
  patientName: z.string().min(1),
  amount: z.number().positive(),
  method: z.enum(['Credit Card', 'Cash', 'Insurance EFT', 'Bank Transfer']),
  invoiceId: z.string().optional(),
  date: z.string().optional(),
  status: z.enum(['Completed', 'Pending', 'Reconciled']).optional(),
  notes: z.string().optional(),
});

export const pharmacySaleCreateSchema = z.object({
  customer: z.string().min(1),
  medication: z.string().min(1),
  quantity: z.number().positive(),
  amount: z.number().positive(),
  date: z.string().optional(),
  payment: z.enum(['Cash', 'Card', 'Insurance']).optional(),
  status: z.enum(['Completed', 'Pending', 'Refunded']).optional(),
  prescriptionId: z.string().optional(),
  appointmentId: z.string().optional(),
});

export const consultationCreateSchema = z.object({
  patientName: z.string().min(1),
  doctorName: z.string().min(1),
  chiefComplaint: z.string().min(1),
  notes: z.string().optional(),
  appointmentId: z.string().optional(),
  status: z.enum(['Scheduled', 'In Progress', 'Completed']).optional(),
});

export const diagnosisCreateSchema = z.object({
  patientName: z.string().min(1),
  doctorName: z.string().min(1),
  code: z.string().min(1),
  diagnosis: z.string().min(1),
  category: z.string().min(1),
  notes: z.string().optional(),
  appointmentId: z.string().optional(),
});

export const treatmentNoteCreateSchema = z.object({
  patientName: z.string().min(1),
  doctorName: z.string().min(1),
  content: z.string().min(1),
  appointmentId: z.string().optional(),
});

export const medicalHistoryCreateSchema = z.object({
  patientName: z.string().min(1),
  condition: z.string().min(1),
  category: z.string().min(1),
  year: z.string().optional(),
  notes: z.string().optional(),
});

export const prescriptionCreateSchema = z.object({
  patientName: z.string().min(1),
  doctorName: z.string().min(1),
  medication: z.string().min(1),
  dosage: z.string().min(1),
  frequency: z.string().min(1),
  duration: z.string().min(1),
  notes: z.string().optional(),
  appointmentId: z.string().optional(),
});

export const labReportCreateSchema = z.object({
  patientName: z.string().min(1),
  doctorName: z.string().min(1),
  testName: z.string().min(1),
  priority: z.string().min(1),
  notes: z.string().optional(),
  appointmentId: z.string().optional(),
});

export const medicineCreateSchema = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
  stock: z.number().nonnegative(),
  minStock: z.number().nonnegative(),
  unit: z.string().min(1),
  price: z.number().nonnegative(),
});

export const supplierCreateSchema = z.object({
  name: z.string().min(1),
  contact: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email().optional(),
  address: z.string().optional(),
});

export const roleCreateSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  permissionIds: z.array(z.string()).optional(),
});

export const rolePermissionsSchema = z.object({
  permissionIds: z.array(z.string()),
});

export const settingsUpdateSchema = z.record(z.unknown());
