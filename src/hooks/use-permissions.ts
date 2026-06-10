'use client';

import { useEffect, useState } from 'react';
import { getSession } from '@/lib/auth/demo-users';
import { hasPermission } from '@/lib/auth/permissions';
import { getPermissionsForRoleName } from '@/lib/auth/roles-store';

/** Check permissions for the logged-in user's role. Demo: no session = full access. */
export function usePermissions() {
  const [permissionIds, setPermissionIds] = useState<string[] | null>(null);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      setPermissionIds(null);
      return;
    }
    setPermissionIds(getPermissionsForRoleName(session.role));
  }, []);

  const can = (permissionId: string): boolean => {
    const session = getSession();
    if (session?.role === 'Super Admin') return true;
    if (permissionIds === null) return true;
    return hasPermission(permissionIds, permissionId);
  };

  return { can, permissionIds, role: getSession()?.role ?? null };
}
