'use client';

import { motion } from 'framer-motion';
import { Ambulance, MapPin, Phone, Radio, Plus, Search } from 'lucide-react';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { cn } from '@/lib/utils';

const fleet = [
  { id: 'AMB-01', plate: 'TX-8921', type: 'Advanced Life Support', status: 'In Service', location: 'Station A', driver: 'Marcus Bell', contact: '+1 555-0192' },
  { id: 'AMB-02', plate: 'TX-4309', type: 'Basic Life Support', status: 'Dispatched', location: 'Route 66 (mile 14)', driver: 'Sarah Connor', contact: '+1 555-0193' },
  { id: 'AMB-03', plate: 'TX-2911', type: 'Advanced Life Support', status: 'Dispatched', location: 'Broadway & 4th', driver: 'John Doe', contact: '+1 555-0194' },
  { id: 'AMB-04', plate: 'TX-7742', type: 'Neonatal Transport', status: 'In Service', location: 'Station B', driver: 'Rebecca Vance', contact: '+1 555-0195' },
  { id: 'AMB-05', plate: 'TX-1052', type: 'Basic Life Support', status: 'Maintenance', location: 'Fleet Depot', driver: 'David Kyle', contact: '+1 555-0196' },
];

const statusColor: Record<string, { bg: string; text: string; dot: string }> = {
  'In Service': { bg: 'bg-success-50', text: 'text-success-600', dot: 'bg-success' },
  Dispatched: { bg: 'bg-error-50', text: 'text-error-600', dot: 'bg-error animate-pulse' },
  Maintenance: { bg: 'bg-ivory-100', text: 'text-ivory-500', dot: 'bg-ivory-400' },
};

export default function AmbulancePage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Ambulance Fleet</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Real-time ambulance fleet tracking and emergency dispatch</p>
        </div>
        <ModuleCreateButton preset="ambulanceDispatch">
          <Plus size={16} /> Dispatch Ambulance
        </ModuleCreateButton>
      </motion.div>

      {/* Fleet Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[{ l: 'Total Fleet', v: '5' }, { l: 'Available', v: '2', c: 'text-success' }, { l: 'Dispatched', v: '2', c: 'text-error' }, { l: 'Maintenance', v: '1', c: 'text-ivory-400' }].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.06 }} className="glass-card p-4 text-center">
            <p className={cn('text-2xl font-display font-bold', s.c || 'text-primary')}>{s.v}</p>
            <p className="text-[10px] text-ivory-500 font-heading mt-1">{s.l}</p>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="glass-card overflow-hidden">
        <table className="table-premium">
          <thead><tr><th>Ambulance ID</th><th>Plate</th><th>Type</th><th>Location</th><th>Driver</th><th>Contact</th><th>Status</th></tr></thead>
          <tbody>
            {fleet.map((amb) => {
              const style = statusColor[amb.status] || statusColor['Maintenance'];
              return (
                <tr key={amb.id}>
                  <td>
                    <div className="flex items-center gap-2">
                      <Ambulance size={16} className="text-ivory-400" />
                      <span className="text-sm font-heading font-semibold text-primary">{amb.id}</span>
                    </div>
                  </td>
                  <td className="text-sm font-mono text-ivory-500">{amb.plate}</td>
                  <td className="text-sm">{amb.type}</td>
                  <td>
                    <div className="flex items-center gap-1 text-sm text-ivory-500">
                      <MapPin size={12} className="text-ivory-400 shrink-0" />
                      <span className="truncate max-w-[150px]">{amb.location}</span>
                    </div>
                  </td>
                  <td className="text-sm font-medium">{amb.driver}</td>
                  <td className="text-sm text-ivory-500">{amb.contact}</td>
                  <td>
                    <span className={cn('flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-heading font-semibold w-fit', style.bg, style.text)}>
                      <span className={cn('w-1.5 h-1.5 rounded-full', style.dot)} />
                      {amb.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
