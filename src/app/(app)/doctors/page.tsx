'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus } from 'lucide-react';
import { mockDoctors } from '@/lib/mock-data';
import { CreateButton } from '@/components/ui/action-buttons';
import { ClientOnly } from '@/components/ui/client-only';
import { PermissionGate } from '@/components/auth/permission-gate';
import {
  addDoctor,
  getAllDoctors,
  isDoctorEmailTaken,
} from '@/lib/data/hms-data';
import { cn } from '@/lib/utils';
import type { DoctorStatus } from '@/lib/types';

const statusStyles: Record<DoctorStatus, { dot: string; text: string; bg: string }> = {
  'Available': { dot: 'bg-success', text: 'text-success-600', bg: 'bg-success-50' },
  'In Surgery': { dot: 'bg-blue-500', text: 'text-blue-600', bg: 'bg-blue-50' },
  'On Leave': { dot: 'bg-ivory-400', text: 'text-ivory-500', bg: 'bg-ivory-100' },
  'Busy': { dot: 'bg-warning', text: 'text-warning-600', bg: 'bg-warning-50' },
  'Off Duty': { dot: 'bg-ivory-300', text: 'text-ivory-400', bg: 'bg-ivory-100' },
};

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

const departmentOptions = [
  'Cardiology',
  'Orthopedics',
  'Neurology',
  'Dermatology',
  'Emergency',
  'Pediatrics',
  'Oncology',
  'Gastroenterology',
];

export default function DoctorsPage() {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [doctors, setDoctors] = useState(mockDoctors);
  const [mounted, setMounted] = useState(false);

  const refresh = () => setDoctors(getAllDoctors());

  useEffect(() => {
    refresh();
    setMounted(true);
  }, []);

  const departments = ['All', ...new Set(doctors.map((d) => d.department))];

  const filtered = doctors.filter((d) => {
    const matchSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialization.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === 'All' || d.department === deptFilter;
    return matchSearch && matchDept;
  });

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Doctors</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">
            Doctor directory, specialties, and availability
          </p>
        </div>
        <PermissionGate permission="doctors.create">
          <CreateButton
            title="Add Doctor"
            description="Register a clinical profile. For login access, also add the user under Administration → Users with the Doctor role."
            fields={[
              { name: 'name', label: 'Doctor Name', placeholder: 'Dr. James Mitchell', required: true },
              { name: 'specialization', label: 'Specialization', placeholder: 'e.g. Cardiology', required: true },
              {
                name: 'department',
                label: 'Department',
                type: 'select',
                placeholder: 'Select department',
                options: departmentOptions,
                required: true,
              },
              { name: 'email', label: 'Email', type: 'email', placeholder: 'doctor@medixa.com' },
              { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+1 555-0000' },
              { name: 'experience', label: 'Experience (years)', type: 'number', placeholder: '10' },
              { name: 'consultationFee', label: 'Consultation Fee ($)', type: 'number', placeholder: '250' },
              {
                name: 'status',
                label: 'Status',
                type: 'select',
                placeholder: 'Select status',
                options: ['Available', 'Busy', 'In Surgery', 'On Leave', 'Off Duty'],
              },
            ]}
            submitLabel="Add Doctor"
            successMessage="Doctor profile added to directory"
            validate={(values) => {
              if (values.email && isDoctorEmailTaken(values.email)) {
                return 'A doctor with this email already exists';
              }
              return null;
            }}
            onSubmit={(values) => {
              addDoctor({
                name: values.name,
                specialization: values.specialization,
                department: values.department,
                email: values.email,
                phone: values.phone,
                experience: values.experience,
                consultationFee: values.consultationFee,
                status: values.status,
              });
              refresh();
            }}
          >
            <Plus size={16} /> Add Doctor
          </CreateButton>
        </PermissionGate>
      </motion.div>

      <ClientOnly
        fallback={
          <div className="glass-card p-4">
            <div className="h-10 rounded-xl bg-ivory-100/80 animate-pulse" />
          </div>
        }
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-4"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
              <input
                type="text"
                placeholder="Search doctors by name or specialization..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                suppressHydrationWarning
                className="input-premium pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {departments.map((d) => (
                <button
                  key={d}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setDeptFilter(d)}
                  className={cn(
                    'px-4 py-2.5 rounded-xl text-xs font-heading font-semibold transition-all',
                    deptFilter === d ? 'bg-primary text-ivory' : 'bg-ivory-100/80 text-ivory-500 hover:bg-ivory-200/60',
                  )}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </ClientOnly>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="table-premium">
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Department</th>
                <th>Status</th>
                <th>Patients</th>
                <th>Experience</th>
                <th>Fee</th>
                <th>Schedule</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((doctor) => {
                const status = statusStyles[doctor.status];
                return (
                  <tr key={doctor.id}>
                    <td>
                      <p className="font-heading font-semibold text-primary text-sm">{doctor.name}</p>
                      <p className="text-xs text-ivory-500">{doctor.specialization}</p>
                    </td>
                    <td className="text-sm">{doctor.department}</td>
                    <td>
                      <span className={cn('inline-flex items-center gap-1.5 text-xs font-heading font-medium', status.text)}>
                        <span className={cn('w-2 h-2 rounded-full shrink-0', status.dot)} />
                        {doctor.status}
                      </span>
                    </td>
                    <td className="text-sm">{doctor.totalPatients.toLocaleString('en-US')}</td>
                    <td className="text-sm">{doctor.experience}y</td>
                    <td className="text-sm">${doctor.consultationFee}</td>
                    <td>
                      <div className="flex gap-1 min-w-[140px]">
                        {days.map((day) => {
                          const available = doctor.schedule.find((s) => s.day === day)?.isAvailable ?? false;
                          return (
                            <span
                              key={day}
                              className={cn(
                                'px-1.5 py-0.5 rounded text-[10px] font-heading font-semibold',
                                available ? 'bg-success-50 text-success-600' : 'bg-ivory-100 text-ivory-400',
                              )}
                            >
                              {day}
                            </span>
                          );
                        })}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <ClientOnly
          fallback={
            <div className="px-6 py-4 border-t border-ivory-100">
              <div className="h-4 w-40 rounded bg-ivory-100 animate-pulse" />
            </div>
          }
        >
          <div className="px-6 py-4 border-t border-ivory-100">
            <p className="text-xs text-ivory-500 font-heading">
              {mounted ? `Showing ${filtered.length} of ${doctors.length} doctors` : 'Loading doctors…'}
            </p>
          </div>
        </ClientOnly>
      </motion.div>
    </div>
  );
}
