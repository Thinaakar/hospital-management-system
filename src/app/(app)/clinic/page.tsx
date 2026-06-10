'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Plus, ArrowUpRight, Bed, Users, DollarSign } from 'lucide-react';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { cn } from '@/lib/utils';

interface ClinicBranch {
  id: string;
  name: string;
  location: string;
  occupancy: string;
  doctorsOnSite: number;
  patientsToday: number;
  revenueToday: number;
  status: 'Operational' | 'Peak Load' | 'Under Maintenance';
}

const mockBranches: ClinicBranch[] = [
  { id: 'BR-01', name: 'MEDIXA Manhattan Premium', location: 'Fifth Avenue, NY', occupancy: '84%', doctorsOnSite: 18, patientsToday: 245, revenueToday: 145000, status: 'Operational' },
  { id: 'BR-02', name: 'MEDIXA Brooklyn Medical', location: 'Dumbo, Brooklyn', occupancy: '92%', doctorsOnSite: 12, patientsToday: 190, revenueToday: 98000, status: 'Peak Load' },
  { id: 'BR-03', name: 'MEDIXA Queens Surgical', location: 'Long Island City', occupancy: '62%', doctorsOnSite: 8, patientsToday: 110, revenueToday: 55000, status: 'Operational' }
];

export default function MultiClinicManagementPage() {
  const [selectedBranch, setSelectedBranch] = useState('BR-01');

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Consultation</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Active consultations and clinic sessions</p>
        </div>
        <ModuleCreateButton preset="consultation">
          <Plus size={16} /> New Consultation
        </ModuleCreateButton>
      </motion.div>

      {/* Branch Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockBranches.map((branch, i) => (
          <motion.div
            key={branch.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => setSelectedBranch(branch.id)}
            className={cn(
              'glass-card-hover p-6 cursor-pointer relative transition-all duration-300',
              selectedBranch === branch.id ? 'border-gold bg-gold/5 shadow-md scale-[1.02]' : 'border-ivory-200/50'
            )}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-heading font-bold text-base text-primary">{branch.name}</h3>
                <p className="text-xs text-ivory-500">{branch.location}</p>
              </div>
              <span className={cn('badge text-[10px] font-heading font-bold uppercase tracking-wider',
                branch.status === 'Operational' ? 'badge-success' : 'badge-error'
              )}>{branch.status}</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center mt-6 pt-4 border-t border-ivory-100">
              <div>
                <p className="text-sm font-display font-bold text-primary">{branch.occupancy}</p>
                <p className="text-[9px] text-ivory-500 font-heading">Bed Occupancy</p>
              </div>
              <div>
                <p className="text-sm font-display font-bold text-primary">{branch.doctorsOnSite}</p>
                <p className="text-[9px] text-ivory-500 font-heading">Doctors On-Site</p>
              </div>
              <div>
                <p className="text-sm font-display font-bold text-primary">{branch.patientsToday}</p>
                <p className="text-[9px] text-ivory-500 font-heading">Patients Today</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Branch detail display */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="glass-card p-6">
        <h3 className="section-heading text-base mb-6">Selected Branch Real-time Operations</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Active Consultation Rooms', value: '18 / 24', sub: '75% room load', icon: <Building2 className="text-gold" /> },
            { label: 'On-Call Nurses present', value: '34', sub: 'Shift roster full', icon: <Users className="text-blue-500" /> },
            { label: 'OPD Check-ins Today', value: '142', sub: 'Avg wait time 14m', icon: <Users className="text-emerald-500" /> },
            { label: 'Revenue Generated (Today)', value: '$145,000', sub: 'Credit & insurance split', icon: <DollarSign className="text-rose-500" /> }
          ].map((s, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-ivory-200/50 bg-ivory-100/30 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm shrink-0">{s.icon}</div>
              <div>
                <p className="text-base font-display font-bold text-primary">{s.value}</p>
                <p className="text-[10px] text-ivory-500 font-heading mt-0.5">{s.label}</p>
                <p className="text-[9px] text-ivory-400 mt-0.5">{s.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
