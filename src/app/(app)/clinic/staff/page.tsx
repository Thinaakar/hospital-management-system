'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Search, Plus, Mail, Phone } from 'lucide-react';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { cn } from '@/lib/utils';

interface StaffProfile {
  id: string;
  name: string;
  role: string;
  dept: string;
  phone: string;
  email: string;
  status: 'Active' | 'On Leave' | 'Off Shift';
}

const mockStaff: StaffProfile[] = [
  { id: 'STF001', name: 'Nathalie Dupont', role: 'Head Nurse', dept: 'Cardiology', phone: '(555) 111-2222', email: 'ndupont@medixa.com', status: 'Active' },
  { id: 'STF002', name: 'Jonathan Carter', role: 'Medical Tech', dept: 'Radiology', phone: '(555) 333-4444', email: 'jcarter@medixa.com', status: 'Active' },
  { id: 'STF003', name: 'Sophia Patel', role: 'Admissions Coord', dept: 'Administration', phone: '(555) 555-6666', email: 'spatel@medixa.com', status: 'On Leave' }
];

export default function StaffManagementPage() {
  const [search, setSearch] = useState('');

  const filtered = mockStaff.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.role.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Staff Management</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Clinical nurses, technical staff, and administrative accounts registry</p>
        </div>
        <ModuleCreateButton preset="staffMember">
          <Plus size={16} /> Register Staff
        </ModuleCreateButton>
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text" placeholder="Search staff profiles by name or role..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-premium pl-10"
          />
        </div>
      </motion.div>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="glass-card overflow-hidden">
        <table className="table-premium">
          <thead>
            <tr>
              <th>Staff ID</th>
              <th>Name</th>
              <th>Role & Title</th>
              <th>Department</th>
              <th>Contact Details</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id}>
                <td><span className="font-mono text-xs font-semibold text-primary">{item.id}</span></td>
                <td className="text-sm font-heading font-semibold text-primary">{item.name}</td>
                <td className="text-sm text-primary font-heading font-medium">{item.role}</td>
                <td className="text-sm text-ivory-500 font-heading">{item.dept}</td>
                <td>
                  <div className="text-xs text-ivory-500 space-y-0.5">
                    <p>{item.phone}</p>
                    <p>{item.email}</p>
                  </div>
                </td>
                <td>
                  <span className={cn('badge text-[10px] font-heading font-semibold',
                    item.status === 'Active' ? 'badge-success' : 'badge-warning'
                  )}>{item.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
