'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building2, Users, Bed, Ambulance, Stethoscope } from 'lucide-react';
import { cn } from '@/lib/utils';

const modules = [
  { name: 'Doctors', href: '/operations/doctors', desc: 'Physician profiles, schedules & performance', icon: <Stethoscope size={24} />, count: 24, color: 'from-gold to-gold-600' },
  { name: 'Departments', href: '/operations/departments', desc: 'Manage hospital departments and divisions', icon: <Building2 size={24} />, count: 12, color: 'from-blue-500 to-blue-600' },
  { name: 'Staff', href: '/operations/staff', desc: 'Staff management, shifts, and assignments', icon: <Users size={24} />, count: 248, color: 'from-emerald-500 to-emerald-600' },
  { name: 'Bed Management', href: '/operations/beds', desc: 'Real-time bed occupancy and allocation', icon: <Bed size={24} />, count: 450, color: 'from-violet-500 to-violet-600' },
  { name: 'Ambulance', href: '/operations/ambulance', desc: 'Fleet tracking and dispatch management', icon: <Ambulance size={24} />, count: 8, color: 'from-rose-500 to-rose-600' },
];

export default function OperationsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Operations</h1>
        <p className="text-sm text-ivory-500 font-heading mt-1">Hospital operations and resource management</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {modules.map((mod, i) => (
          <Link key={mod.name} href={mod.href}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="glass-card-hover p-6 cursor-pointer group text-center">
              <div className={cn('w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform', mod.color)}>
                {mod.icon}
              </div>
              <h3 className="font-heading font-bold text-primary group-hover:text-gold transition-colors">{mod.name}</h3>
              <p className="text-xs text-ivory-500 mt-1 mb-3">{mod.desc}</p>
              <p className="text-2xl font-display font-bold text-primary">{mod.count}</p>
              <p className="text-[10px] text-ivory-500 font-heading uppercase tracking-wider">Total</p>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
