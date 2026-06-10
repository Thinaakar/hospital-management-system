'use client';

import { motion } from 'framer-motion';
import RolesPanel from '@/components/admin/roles-panel';

export default function AdminRolesPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Roles</h1>
        <p className="text-sm text-ivory-500 font-heading mt-1">Create and manage job roles for your hospital staff</p>
      </motion.div>
      <RolesPanel />
    </div>
  );
}
