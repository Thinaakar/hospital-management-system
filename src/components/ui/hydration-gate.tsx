'use client';

import { useEffect, useState } from 'react';

interface HydrationGateProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
}

/**
 * Renders fallback on server + first client pass, then children after mount.
 * Prevents hydration mismatches from localStorage, dates, and browser extensions (fdprocessedid).
 */
export function HydrationGate({ children, fallback }: HydrationGateProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return fallback;
  }

  return children;
}
