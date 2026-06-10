'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Plus, ChevronDown, X, Phone, Mail, MapPin, AlertTriangle, Heart, FileText, Shield } from 'lucide-react';
import { CreateButton, ActionButton } from '@/components/ui/action-buttons';
import { ClientOnly } from '@/components/ui/client-only';
import { PermissionGate } from '@/components/auth/permission-gate';
import { patientRegistrationFields } from '@/lib/forms/patient-registration-fields';
import { addPatient, getAllPatients, isPatientEmailTaken } from '@/lib/data/hms-data';
import { mockPatients } from '@/lib/mock-data';
import { cn, formatDate } from '@/lib/utils';
import type { Patient, PatientStatus } from '@/lib/types';

const statusStyles: Record<PatientStatus, string> = {
  Active: 'badge-success',
  Admitted: 'badge-gold',
  Discharged: 'bg-ivory-100 text-ivory-500 badge',
  Critical: 'badge-error',
  Outpatient: 'bg-blue-50 text-blue-600 badge',
};


export default function PatientsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [page, setPage] = useState(1);
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [mounted, setMounted] = useState(false);

  const refresh = () => setPatients(getAllPatients());

  useEffect(() => {
    refresh();
    setMounted(true);
  }, []);

  const filtered = patients.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.medicalRecordNumber.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Patient Registration</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Register and manage patient profiles</p>
        </div>
        <PermissionGate permission="patients.create">
          <CreateButton
            title="Add Patient"
            description="Register a new patient with full profile details"
            submitLabel="Register Patient"
            successMessage="Patient registered successfully"
            fields={patientRegistrationFields}
            validate={(values) => {
              if (isPatientEmailTaken(values.email)) {
                return 'A patient with this email already exists';
              }
              return null;
            }}
            onSubmit={(values) => {
              addPatient({
                name: values.name,
                email: values.email,
                phone: values.phone,
                dateOfBirth: values.dateOfBirth,
                gender: values.gender,
                bloodGroup: values.bloodGroup,
                address: values.address,
                department: values.department,
                assignedDoctor: values.assignedDoctor,
                status: values.status,
              });
              refresh();
            }}
          >
            <Plus size={16} /> Add Patient
          </CreateButton>
        </PermissionGate>
      </motion.div>

      {/* Filters — client-only to avoid browser extension hydration noise on buttons/inputs */}
      <ClientOnly
        fallback={
          <div className="glass-card p-4">
            <div className="h-10 rounded-xl bg-ivory-100/80 animate-pulse" />
          </div>
        }
      >
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
              <input
                type="text"
                placeholder="Search patients by name or MRN..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                suppressHydrationWarning
                className="input-premium pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {['All', 'Active', 'Admitted', 'Critical', 'Outpatient', 'Discharged'].map((s) => (
                <button
                  key={s}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setStatusFilter(s)}
                  className={cn(
                    'px-4 py-2.5 rounded-xl text-xs font-heading font-semibold transition-all duration-200',
                    statusFilter === s ? 'bg-primary text-ivory' : 'bg-ivory-100/80 text-ivory-500 hover:bg-ivory-200/60',
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </ClientOnly>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table-premium">
            <thead>
              <tr>
                <th>Patient</th>
                <th>MRN</th>
                <th>Department</th>
                <th>Doctor</th>
                <th>Status</th>
                <th>Admitted</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((patient, i) => (
                <tr key={patient.id} className="cursor-pointer" onClick={() => setSelectedPatient(patient)}>
                  <td>
                    <div>
                      <p className="font-heading font-semibold text-primary text-sm">{patient.name}</p>
                      <p className="text-xs text-ivory-500">{patient.gender} · {patient.bloodGroup}</p>
                    </div>
                  </td>
                  <td><span className="font-mono text-xs text-ivory-500">{patient.medicalRecordNumber}</span></td>
                  <td className="text-sm">{patient.department}</td>
                  <td className="text-sm text-ivory-500">{patient.assignedDoctor}</td>
                  <td><span className={statusStyles[patient.status]}>{patient.status}</span></td>
                  <td className="text-sm text-ivory-500">{formatDate(patient.admissionDate)}</td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <ActionButton onClick={() => setSelectedPatient(patient)} className="btn-ghost text-xs">
                      View
                    </ActionButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ClientOnly
          fallback={
            <div className="flex items-center justify-between px-6 py-4 border-t border-ivory-100">
              <div className="h-4 w-40 rounded bg-ivory-100 animate-pulse" />
              <div className="flex gap-1">
                {[1, 2, 3].map((p) => (
                  <div key={p} className="w-8 h-8 rounded-lg bg-ivory-100 animate-pulse" />
                ))}
              </div>
            </div>
          }
        >
          <div className="flex items-center justify-between px-6 py-4 border-t border-ivory-100">
            <p className="text-xs text-ivory-500 font-heading">Showing {filtered.length} of {mounted ? patients.length : mockPatients.length} patients</p>
            <div className="flex gap-1">
              {[1, 2, 3].map((p) => (
                <button
                  key={p}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setPage(p)}
                  className={cn(
                    'w-8 h-8 rounded-lg text-xs font-heading font-semibold transition-colors',
                    p === page ? 'bg-primary text-ivory' : 'text-ivory-500 hover:bg-ivory-100',
                  )}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </ClientOnly>
      </motion.div>

      {/* Patient Drawer */}
      <AnimatePresence>
        {selectedPatient && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="drawer-overlay" onClick={() => setSelectedPatient(null)} />
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="fixed top-0 right-0 h-screen w-full max-w-md bg-white shadow-glass-xl z-50 overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display font-bold text-lg text-primary">Patient Profile</h3>
                  <button onClick={() => setSelectedPatient(null)} className="p-2 rounded-xl hover:bg-ivory-100 transition-colors"><X size={18} /></button>
                </div>

                <div className="text-center mb-6">
                  <h4 className="font-heading font-bold text-xl text-primary">{selectedPatient.name}</h4>
                  <p className="text-sm text-ivory-500 font-heading">{selectedPatient.medicalRecordNumber}</p>
                  <span className={cn('mt-2 inline-block', statusStyles[selectedPatient.status])}>{selectedPatient.status}</span>
                </div>

                <div className="space-y-4">
                  <Section title="Contact Information">
                    <InfoRow icon={<Mail size={14} />} label="Email" value={selectedPatient.email} />
                    <InfoRow icon={<Phone size={14} />} label="Phone" value={selectedPatient.phone} />
                    <InfoRow icon={<MapPin size={14} />} label="Address" value={selectedPatient.address} />
                  </Section>

                  <Section title="Medical Information">
                    <InfoRow icon={<Heart size={14} />} label="Blood Group" value={selectedPatient.bloodGroup} />
                    <InfoRow icon={<FileText size={14} />} label="Department" value={selectedPatient.department} />
                    <InfoRow icon={<FileText size={14} />} label="Doctor" value={selectedPatient.assignedDoctor} />
                  </Section>

                  {selectedPatient.allergies.length > 0 && (
                    <Section title="Allergies">
                      <div className="flex flex-wrap gap-2">
                        {selectedPatient.allergies.map((a) => (
                          <span key={a} className="badge-error flex items-center gap-1"><AlertTriangle size={10} />{a}</span>
                        ))}
                      </div>
                    </Section>
                  )}

                  {selectedPatient.conditions.length > 0 && (
                    <Section title="Conditions">
                      <div className="flex flex-wrap gap-2">
                        {selectedPatient.conditions.map((c) => (<span key={c} className="badge-warning">{c}</span>))}
                      </div>
                    </Section>
                  )}

                  {selectedPatient.insuranceProvider && (
                    <Section title="Insurance">
                      <InfoRow icon={<Shield size={14} />} label="Provider" value={selectedPatient.insuranceProvider} />
                      <InfoRow icon={<FileText size={14} />} label="Policy ID" value={selectedPatient.insuranceId || '—'} />
                    </Section>
                  )}

                  <Section title="Emergency Contact">
                    <InfoRow icon={<Phone size={14} />} label="Name" value={selectedPatient.emergencyContact.name} />
                    <InfoRow icon={<Heart size={14} />} label="Relation" value={selectedPatient.emergencyContact.relation} />
                    <InfoRow icon={<Phone size={14} />} label="Phone" value={selectedPatient.emergencyContact.phone} />
                  </Section>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="p-4 rounded-xl bg-ivory-100/50 border border-ivory-200/40">
      <h5 className="text-xs font-heading font-semibold text-ivory-500 uppercase tracking-wider mb-3">{title}</h5>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-ivory-400">{icon}</span>
      <span className="text-ivory-500 w-20 shrink-0">{label}</span>
      <span className="text-primary font-medium">{value}</span>
    </div>
  );
}
