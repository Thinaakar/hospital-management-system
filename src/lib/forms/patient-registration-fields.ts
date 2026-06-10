import type { FormField } from '@/components/ui/app-action-provider';
import { mockDoctors } from '@/lib/mock-data';

const departments = [...new Set(mockDoctors.map((d) => d.department))];
const doctorNames = mockDoctors.map((d) => d.name);

export const patientRegistrationFields: FormField[] = [
  { name: 'name', label: 'Full Name', placeholder: 'Patient full name', required: true },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'patient@email.com', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+1 555-0000', required: true },
  { name: 'dateOfBirth', label: 'Date of Birth', type: 'date', required: true },
  {
    name: 'gender',
    label: 'Gender',
    type: 'select',
    placeholder: 'Select gender',
    required: true,
    options: ['Male', 'Female', 'Other'],
  },
  {
    name: 'bloodGroup',
    label: 'Blood Group',
    type: 'select',
    placeholder: 'Select blood group',
    required: true,
    options: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
  },
  { name: 'address', label: 'Address', type: 'textarea', placeholder: 'Street, city, state', required: true },
  {
    name: 'department',
    label: 'Department',
    type: 'select',
    placeholder: 'Select department',
    required: true,
    options: departments,
  },
  {
    name: 'assignedDoctor',
    label: 'Assigned Doctor',
    type: 'select',
    placeholder: 'Select doctor',
    required: true,
    options: doctorNames,
  },
  {
    name: 'status',
    label: 'Patient Status',
    type: 'select',
    placeholder: 'Select status',
    required: true,
    options: ['Active', 'Admitted', 'Outpatient', 'Critical', 'Discharged'],
  },
];
