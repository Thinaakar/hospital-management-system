'use client';

import { motion } from 'framer-motion';
import UsersListPanel from '@/components/admin/users-list-panel';

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Users List</h1>
        <p className="text-sm text-ivory-500 font-heading mt-1">Manage staff accounts and login credentials</p>
      </motion.div>
      <UsersListPanel />
    </div>
  );
}
