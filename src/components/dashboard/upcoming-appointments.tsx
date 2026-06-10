'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { getTodaysAppointments } from '@/lib/data/hms-data';
import type { Appointment } from '@/lib/types';

const statusColor: Record<string, string> = {
  Confirmed: 'badge-success',
  Scheduled: 'badge-gold',
  'In Progress': 'badge-warning',
  Completed: 'bg-ivory-100 text-ivory-500 badge',
  Cancelled: 'badge-error',
};

export default function UpcomingAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    setAppointments(getTodaysAppointments());
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.5 }}
      className="glass-card-hover p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="section-heading">Upcoming Appointments</h3>
          <p className="text-xs text-ivory-500 font-heading mt-1">Today&apos;s schedule at a glance</p>
        </div>
        <Link
          href="/appointments/booking"
          className="text-xs font-heading font-semibold text-gold hover:text-gold-600 transition-colors"
        >
          View all
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="table-premium">
          <thead>
            <tr>
              <th>Time</th>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center text-sm text-ivory-500 py-6">
                  No appointments scheduled for today.
                </td>
              </tr>
            ) : (
              appointments.map((apt) => (
                <tr key={apt.id} className="hover:bg-ivory-100/30 transition-colors">
                  <td className="font-heading font-semibold text-primary whitespace-nowrap">{apt.time}</td>
                  <td className="font-heading font-medium text-primary">{apt.patientName}</td>
                  <td className="text-ivory-500">{apt.doctorName}</td>
                  <td>
                    <span className={cn(statusColor[apt.status] || 'badge-gold')}>{apt.status}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
