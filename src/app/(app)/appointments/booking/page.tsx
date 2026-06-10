'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronRight } from 'lucide-react';
import { CreateButton } from '@/components/ui/action-buttons';
import { ClientOnly } from '@/components/ui/client-only';
import { PermissionGate } from '@/components/auth/permission-gate';
import { mockAppointments } from '@/lib/mock-data';
import {
  bookAppointment,
  findDoctorByName,
  findPatientByName,
  getAllAppointments,
  getDoctorOptions,
  getPatientOptions,
} from '@/lib/data/hms-data';
import type { Appointment, AppointmentStatus } from '@/lib/types';

const statusStyles: Record<AppointmentStatus, string> = {
  Scheduled: 'badge-gold',
  Confirmed: 'badge-success',
  'In Progress': 'badge-warning',
  Completed: 'bg-ivory-100 text-ivory-500 badge',
  Cancelled: 'badge-error',
  'No Show': 'bg-ivory-100 text-ivory-400 badge',
};

const appointmentTypes = ['Consultation', 'Follow-up', 'Surgery', 'Emergency', 'Lab Test', 'Radiology'];
const priorityOptions = ['Low', 'Normal', 'High', 'Urgent'];

function sortAppointments(list: Appointment[]): Appointment[] {
  return [...list].sort((a, b) => {
    const dateCompare = a.date.localeCompare(b.date);
    if (dateCompare !== 0) return dateCompare;
    return a.time.localeCompare(b.time);
  });
}

export default function AppointmentBookingPage() {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [mounted, setMounted] = useState(false);
  const [todayLabel, setTodayLabel] = useState('');
  const [patientOptions, setPatientOptions] = useState<string[]>([]);
  const [doctorOptions, setDoctorOptions] = useState<string[]>([]);

  const refresh = () => {
    setAppointments(sortAppointments(getAllAppointments()));
    setPatientOptions(getPatientOptions().map((p) => p.name));
    setDoctorOptions(getDoctorOptions().map((d) => d.name));
  };

  useEffect(() => {
    refresh();
    setTodayLabel(
      new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      }),
    );
    setMounted(true);
  }, []);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Appointment Booking</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Schedule and manage patient appointments</p>
        </div>
        <ClientOnly
          fallback={
            <button type="button" className="btn-gold flex items-center gap-2 self-start opacity-60" disabled>
              <Calendar size={16} /> Book Appointment
            </button>
          }
        >
          <PermissionGate permission="appointments.create">
            <CreateButton
              title="Book Appointment"
              description="Schedule a patient visit with a doctor"
              submitLabel="Book Appointment"
              successMessage="Appointment booked — visible in queue when scheduled for today"
              validate={(values) => {
                if (!findPatientByName(values.patient)) return 'Select a valid patient';
                if (!findDoctorByName(values.doctor)) return 'Select a valid doctor';
                if (!values.date) return 'Appointment date is required';
                if (!values.time.trim()) return 'Appointment time is required';
                const timeMatch = /^([01]?\d|2[0-3]):[0-5]\d$/.test(values.time.trim());
                if (!timeMatch) return 'Enter time as HH:MM (e.g. 09:30)';
                return null;
              }}
              onSubmit={(values) => {
                const patient = findPatientByName(values.patient)!;
                const doctor = findDoctorByName(values.doctor)!;

                bookAppointment({
                  patientId: patient.id,
                  patientName: patient.name,
                  doctorId: doctor.id,
                  doctorName: doctor.name,
                  department: doctor.department,
                  date: values.date,
                  time: values.time.trim(),
                  duration: values.duration || '30',
                  type: values.type,
                  priority: values.priority || 'Normal',
                  notes: values.notes,
                });
                refresh();
              }}
              fields={[
                {
                  name: 'patient',
                  label: 'Patient',
                  type: 'select',
                  placeholder: 'Select patient',
                  options: patientOptions.length ? patientOptions : ['No patients available'],
                  required: true,
                },
                {
                  name: 'doctor',
                  label: 'Doctor',
                  type: 'select',
                  placeholder: 'Select doctor',
                  options: doctorOptions.length ? doctorOptions : ['No doctors available'],
                  required: true,
                },
                { name: 'date', label: 'Date', type: 'date', required: true },
                { name: 'time', label: 'Time', type: 'text', placeholder: '09:30', required: true },
                { name: 'duration', label: 'Duration (minutes)', type: 'number', placeholder: '30' },
                {
                  name: 'type',
                  label: 'Appointment Type',
                  type: 'select',
                  placeholder: 'Select type',
                  options: appointmentTypes,
                  required: true,
                },
                {
                  name: 'priority',
                  label: 'Priority',
                  type: 'select',
                  placeholder: 'Select priority',
                  options: priorityOptions,
                },
                { name: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Optional details' },
              ]}
            >
              <Calendar size={16} /> Book Appointment
            </CreateButton>
          </PermissionGate>
        </ClientOnly>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-ivory-200/40 flex items-center justify-between">
          <h3 className="font-heading font-semibold text-primary">Scheduled Appointments</h3>
          <ClientOnly fallback={<span className="text-xs text-ivory-400">—</span>}>
            <span className="text-xs text-ivory-500 font-heading">{todayLabel}</span>
          </ClientOnly>
        </div>
        <div className="divide-y divide-ivory-100">
          {appointments.length === 0 ? (
            <p className="px-6 py-8 text-sm text-ivory-500 font-heading text-center">No appointments scheduled yet.</p>
          ) : (
            appointments.map((apt, i) => (
              <motion.div
                key={apt.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.05 }}
                className="flex items-center gap-4 px-6 py-4 hover:bg-ivory-100/30 transition-colors cursor-pointer group"
              >
                <div className="w-20 text-center shrink-0">
                  <p className="text-[10px] text-ivory-400 font-heading">{apt.date}</p>
                  <p className="text-sm font-display font-bold text-primary">{apt.time}</p>
                  <p className="text-[10px] text-ivory-400 font-heading">{apt.duration} min</p>
                </div>
                <div className="w-px h-10 bg-ivory-200/50" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-heading font-semibold text-primary group-hover:text-gold transition-colors">
                    {apt.patientName}
                  </p>
                  <p className="text-xs text-ivory-500 mt-0.5">
                    {apt.doctorName} · {apt.department}
                  </p>
                </div>
                <span className="text-xs font-heading text-ivory-400 hidden sm:inline">{apt.type}</span>
                <span className={statusStyles[apt.status]}>{apt.status}</span>
                <ChevronRight size={16} className="text-ivory-300 group-hover:text-gold transition-colors" />
              </motion.div>
            ))
          )}
        </div>
        <ClientOnly
          fallback={
            <div className="px-6 py-4 border-t border-ivory-100">
              <div className="h-4 w-48 rounded bg-ivory-100 animate-pulse" />
            </div>
          }
        >
          <div className="px-6 py-4 border-t border-ivory-100">
            <p className="text-xs text-ivory-500 font-heading">
              {mounted
                ? `Showing ${appointments.length} appointment${appointments.length !== 1 ? 's' : ''}`
                : 'Loading appointments…'}
            </p>
          </div>
        </ClientOnly>
      </motion.div>
    </div>
  );
}
