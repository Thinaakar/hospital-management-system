'use client';

import { motion } from 'framer-motion';
import { Users, Search, Plus, Phone, Mail } from 'lucide-react';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { cn, getInitials } from '@/lib/utils';

const staffMembers = [
  { id: 'S001', name: 'Rebecca Wilson', role: 'Head Nurse', dept: 'ICU', shift: 'Morning', status: 'Active', phone: '+1 555-2001' },
  { id: 'S002', name: 'Maria Gonzalez', role: 'Lab Technician', dept: 'Pathology', shift: 'Morning', status: 'Active', phone: '+1 555-2002' },
  { id: 'S003', name: 'James Cooper', role: 'Receptionist', dept: 'Front Desk', shift: 'Evening', status: 'Active', phone: '+1 555-2003' },
  { id: 'S004', name: 'Linda Thompson', role: 'Nurse', dept: 'Cardiology', shift: 'Night', status: 'On Leave', phone: '+1 555-2004' },
  { id: 'S005', name: 'Robert Davis', role: 'Pharmacist', dept: 'Pharmacy', shift: 'Morning', status: 'Active', phone: '+1 555-2005' },
  { id: 'S006', name: 'Emily Brown', role: 'Nurse', dept: 'Pediatrics', shift: 'Rotating', status: 'Active', phone: '+1 555-2006' },
  { id: 'S007', name: 'Michael Green', role: 'Radiologist Tech', dept: 'Radiology', shift: 'Morning', status: 'Active', phone: '+1 555-2007' },
  { id: 'S008', name: 'Sarah Williams', role: 'Accountant', dept: 'Finance', shift: 'Morning', status: 'Active', phone: '+1 555-2008' },
];

const shiftColor: Record<string, string> = {
  Morning: 'bg-gold-50 text-gold-700 badge', Evening: 'bg-blue-50 text-blue-600 badge',
  Night: 'bg-violet-50 text-violet-600 badge', Rotating: 'bg-ivory-100 text-ivory-500 badge',
};

const gradients = ['from-gold to-gold-600', 'from-blue-500 to-blue-600', 'from-violet-500 to-violet-600', 'from-emerald-500 to-emerald-600', 'from-rose-500 to-rose-600', 'from-cyan-500 to-cyan-600', 'from-amber-500 to-amber-600', 'from-indigo-500 to-indigo-600'];

export default function StaffPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Staff Management</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Manage hospital staff, shifts, and assignments</p>
        </div>
        <ModuleCreateButton preset="staffMember">
          <Plus size={16} /> Register Staff
        </ModuleCreateButton>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input type="text" placeholder="Search staff..." className="input-premium pl-10" />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="glass-card overflow-hidden">
        <table className="table-premium">
          <thead><tr><th>Staff Member</th><th>Role</th><th>Department</th><th>Shift</th><th>Status</th><th>Contact</th></tr></thead>
          <tbody>
            {staffMembers.map((s, i) => (
              <tr key={s.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className={cn('w-9 h-9 rounded-xl bg-gradient-to-br flex items-center justify-center text-white font-heading font-bold text-xs', gradients[i % gradients.length])}>{getInitials(s.name)}</div>
                    <div>
                      <p className="text-sm font-heading font-semibold text-primary">{s.name}</p>
                      <p className="text-[10px] text-ivory-400 font-mono">{s.id}</p>
                    </div>
                  </div>
                </td>
                <td className="text-sm">{s.role}</td>
                <td className="text-sm text-ivory-500">{s.dept}</td>
                <td><span className={shiftColor[s.shift] || 'badge-gold'}>{s.shift}</span></td>
                <td><span className={cn('badge', s.status === 'Active' ? 'badge-success' : 'badge-warning')}>{s.status}</span></td>
                <td><span className="text-xs text-ivory-500">{s.phone}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
