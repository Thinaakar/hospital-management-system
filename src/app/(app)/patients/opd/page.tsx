'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Clock, Plus, FileText, Stethoscope, CheckCircle2, LogIn } from 'lucide-react';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { ClientOnly } from '@/components/ui/client-only';
import { useAppActions } from '@/components/ui/app-action-provider';
import {
  checkInAppointment,
  completeVisit,
  createInvoiceFromAppointment,
  getInvoiceByAppointmentId,
  getTodaysAppointments,
  startVisitFromAppointment,
} from '@/lib/data/hms-data';
import type { Appointment, AppointmentStatus } from '@/lib/types';

const statusColor: Record<string, string> = {
  'In Consultation': 'badge-success',
  Waiting: 'badge-warning',
  Scheduled: 'badge-gold',
  Completed: 'bg-ivory-100 text-ivory-500 badge',
};

function queueLabel(status: AppointmentStatus): string {
  if (status === 'In Progress') return 'In Consultation';
  if (status === 'Confirmed' || status === 'Scheduled') return 'Waiting';
  if (status === 'Completed') return 'Completed';
  return status;
}

function waitEstimate(status: AppointmentStatus, index: number): string {
  if (status === 'In Progress') return '0 min';
  if (status === 'Completed') return '—';
  return `${index * 15} min`;
}

function toQueueRow(appointments: Appointment[]) {
  return appointments
    .filter((a) => a.status !== 'Cancelled' && a.status !== 'No Show')
    .map((a, i) => ({
      id: a.id,
      patient: a.patientName,
      token: `Q-${String(i + 1).padStart(3, '0')}`,
      doctor: a.doctorName,
      department: a.department,
      time: a.time,
      aptStatus: a.status,
      status: queueLabel(a.status),
      waitTime: waitEstimate(a.status, i),
    }));
}

export default function OPDPage() {
  const router = useRouter();
  const { toast } = useAppActions();
  const [queue, setQueue] = useState<ReturnType<typeof toQueueRow>>([]);
  const [mounted, setMounted] = useState(false);

  const refresh = () => setQueue(toQueueRow(getTodaysAppointments()));

  useEffect(() => {
    refresh();
    setMounted(true);
  }, []);

  const handleCheckIn = (id: string) => {
    if (checkInAppointment(id)) {
      toast('Patient checked in', 'success');
      refresh();
    }
  };

  const handleStartVisit = (id: string) => {
    const consultation = startVisitFromAppointment(id);
    if (consultation) {
      toast('Consultation started — continue in Clinical', 'success');
      refresh();
      router.push(`/clinical/encounter?id=${id}`);
    }
  };

  const handleComplete = (id: string) => {
    if (completeVisit(id)) {
      toast('Visit completed — ready for billing', 'success');
      refresh();
    }
  };

  const handleBill = (id: string) => {
    try {
      const invoice = createInvoiceFromAppointment(id);
      if (invoice) {
        toast(`Invoice ${invoice.id} created`, 'success');
        router.push('/billing/invoices');
      }
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Cannot bill this visit', 'error');
    }
  };

  const renderAction = (item: ReturnType<typeof toQueueRow>[number]) => {
    const invoiced = Boolean(getInvoiceByAppointmentId(item.id));

    if (item.aptStatus === 'Scheduled') {
      return (
        <button
          type="button"
          onClick={() => handleCheckIn(item.id)}
          className="text-xs font-heading font-semibold text-brand-700 hover:text-brand-900 flex items-center gap-1"
        >
          <LogIn size={12} /> Check in
        </button>
      );
    }

    if (item.aptStatus === 'Confirmed') {
      return (
        <button
          type="button"
          onClick={() => handleStartVisit(item.id)}
          className="text-xs font-heading font-semibold text-gold hover:text-gold/80 flex items-center gap-1"
        >
          <Stethoscope size={12} /> Start consultation
        </button>
      );
    }

    if (item.aptStatus === 'In Progress') {
      return (
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => router.push(`/clinical/encounter?id=${item.id}`)}
            className="text-xs font-heading font-semibold text-brand-700 flex items-center gap-1"
          >
            <Stethoscope size={12} /> Clinical
          </button>
          <button
            type="button"
            onClick={() => handleComplete(item.id)}
            className="text-xs font-heading font-semibold text-success-600 flex items-center gap-1"
          >
            <CheckCircle2 size={12} /> Complete visit
          </button>
        </div>
      );
    }

    if (item.aptStatus === 'Completed') {
      if (invoiced) {
        return (
          <button
            type="button"
            onClick={() => router.push('/billing/invoices')}
            className="text-xs font-heading font-semibold text-ivory-500 flex items-center gap-1"
          >
            <FileText size={12} /> View invoice
          </button>
        );
      }
      return (
        <button
          type="button"
          onClick={() => handleBill(item.id)}
          className="text-xs font-heading font-semibold text-gold hover:text-gold/80 flex items-center gap-1"
        >
          <FileText size={12} /> Bill visit
        </button>
      );
    }

    return <span className="text-xs text-ivory-400">—</span>;
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Appointment Queue</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">
            Check in → Start consultation → Complete visit → Bill
          </p>
        </div>
        <ModuleCreateButton preset="queueToken" onSaved={refresh}>
          <Plus size={16} /> Generate Token
        </ModuleCreateButton>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-ivory-200/40">
          <h3 className="font-heading font-semibold text-primary text-sm">Current Queue</h3>
        </div>
        <table className="table-premium">
          <thead>
            <tr>
              <th>Token</th>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Department</th>
              <th>Time</th>
              <th>Wait</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {mounted && queue.length === 0 && (
              <tr>
                <td colSpan={8} className="text-center text-sm text-ivory-500 py-8">
                  No appointments booked for today.
                </td>
              </tr>
            )}
            {queue.map((item) => (
              <tr key={item.id}>
                <td>
                  <span className="px-2.5 py-1 rounded-lg bg-primary text-ivory text-xs font-heading font-bold">
                    {item.token}
                  </span>
                </td>
                <td>
                  <span className="text-sm font-heading font-medium text-primary">{item.patient}</span>
                </td>
                <td className="text-sm text-ivory-500">{item.doctor}</td>
                <td className="text-sm text-ivory-500">{item.department}</td>
                <td className="text-sm text-ivory-500">{item.time}</td>
                <td>
                  <span className="flex items-center gap-1 text-xs text-ivory-500">
                    <Clock size={12} />
                    {item.waitTime}
                  </span>
                </td>
                <td>
                  <span className={statusColor[item.status] || 'badge-gold'}>{item.status}</span>
                </td>
                <td>{renderAction(item)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <ClientOnly
          fallback={
            <div className="px-6 py-4 border-t border-ivory-100">
              <div className="h-4 w-32 rounded bg-ivory-100 animate-pulse" />
            </div>
          }
        >
          <div className="px-6 py-4 border-t border-ivory-100">
            <p className="text-xs text-ivory-500 font-heading">
              {queue.length} appointment{queue.length === 1 ? '' : 's'} today
            </p>
          </div>
        </ClientOnly>
      </motion.div>
    </div>
  );
}
