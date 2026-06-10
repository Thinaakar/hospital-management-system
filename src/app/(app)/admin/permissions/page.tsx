'use client';

import { Suspense } from 'react';
import { motion } from 'framer-motion';
import PermissionsPanel from '@/components/admin/permissions-panel';

function PermissionsContent() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Permissions</h1>
        <p className="text-sm text-ivory-500 font-heading mt-1">
          Assign module access for each role across the hospital system
        </p>
      </motion.div>
      <PermissionsPanel />
    </div>
  );
}

export default function AdminPermissionsPage() {
  return (
    <Suspense fallback={<div className="text-sm text-ivory-500 font-heading">Loading permissions…</div>}>
      <PermissionsContent />
    </Suspense>
  );
}
