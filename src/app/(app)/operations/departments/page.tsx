'use client';

import { motion } from 'framer-motion';
import { Building2, Users, Bed, Activity, ArrowUpRight, Search, Plus } from 'lucide-react';
import { mockDepartmentPerformance } from '@/lib/mock-data';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import { cn } from '@/lib/utils';

const deptHeads: Record<string, string> = {
  Cardiology: 'Dr. James Mitchell',
  Orthopedics: 'Dr. Sarah Palmer',
  Neurology: 'Dr. Aiden Foster',
  Dermatology: 'Dr. Priya Sharma',
  Emergency: 'Dr. Michael Torres',
  Pediatrics: 'Dr. Lena Nordström',
};

const deptIcons: Record<string, React.ReactNode> = {
  Cardiology: <Activity size={20} className="text-rose-500" />,
  Orthopedics: <Bed size={20} className="text-blue-500" />,
  Neurology: <Users size={20} className="text-violet-500" />,
  Dermatology: <Building2 size={20} className="text-emerald-500" />,
  Emergency: <Activity size={20} className="text-error" />,
  Pediatrics: <Users size={20} className="text-cyan-500" />,
};

export default function DepartmentsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Departments</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Manage institutional departments and clinical divisions</p>
        </div>
        <ModuleCreateButton preset="department">
          <Plus size={16} /> Add Department
        </ModuleCreateButton>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {mockDepartmentPerformance.map((dept, i) => (
          <motion.div key={dept.department} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.06 }}
            className="glass-card-hover p-6 cursor-pointer group">
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-ivory-100 flex items-center justify-center">
                {deptIcons[dept.department] || <Building2 size={20} className="text-gold" />}
              </div>
              <span className={cn('badge', dept.occupancy >= 80 ? 'badge-error' : dept.occupancy >= 60 ? 'badge-gold' : 'badge-success')}>
                {dept.occupancy}% Occupancy
              </span>
            </div>

            <h3 className="font-heading font-bold text-lg text-primary group-hover:text-gold transition-colors">{dept.department}</h3>
            <p className="text-xs text-ivory-500 mt-1 mb-4">Head: {deptHeads[dept.department] || 'Dr. James Mitchell'}</p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-ivory-200/40 text-sm">
              <div>
                <p className="text-lg font-display font-bold text-primary">{dept.patients.toLocaleString()}</p>
                <p className="text-[10px] text-ivory-500 font-heading uppercase tracking-wider">Patients (YTD)</p>
              </div>
              <div>
                <p className="text-lg font-display font-bold text-primary">${(dept.revenue / 1000).toFixed(0)}K</p>
                <p className="text-[10px] text-ivory-500 font-heading uppercase tracking-wider">Revenue (YTD)</p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-ivory-200/40 flex items-center justify-between text-xs">
              <span className="text-ivory-500 flex items-center gap-1">Satisfaction: <span className="font-semibold text-success-600">{dept.satisfaction}%</span></span>
              <span className="text-gold flex items-center gap-0.5">Details <ArrowUpRight size={14} /></span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
