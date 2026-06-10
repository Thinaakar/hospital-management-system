'use client';

import { usePermissions } from '@/hooks/use-permissions';

interface PermissionGateProps {
  permission: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/** Renders children only when the current user has the given permission. */
export function PermissionGate({ permission, children, fallback = null }: PermissionGateProps) {
  const { can } = usePermissions();
  if (!can(permission)) return fallback;
  return children;
}
