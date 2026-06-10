'use client';

import { useState } from 'react';
import Sidebar from '@/components/layout/sidebar';
import Header from '@/components/layout/header';
import { AppActionProvider } from '@/components/ui/app-action-provider';
import { HydrationGate } from '@/components/ui/hydration-gate';

function AppShellSkeleton() {
  return (
    <div className="min-h-screen bg-ivory">
      <div className="fixed top-0 left-0 z-50 hidden lg:block w-[260px] h-screen bg-charcoal/90" />
      <div className="lg:pl-[260px] min-h-screen flex flex-col">
        <div className="h-16 bg-white/80 border-b border-ivory-200/60" />
        <main className="flex-1 p-6 lg:p-8 space-y-4">
          <div className="h-8 w-56 rounded-lg bg-ivory-200/80 animate-pulse" />
          <div className="h-24 rounded-2xl bg-white border border-ivory-200/80 animate-pulse" />
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-28 rounded-2xl bg-white border border-ivory-200/80 animate-pulse" />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <HydrationGate fallback={<AppShellSkeleton />}>
      <AppActionProvider>
        <div className="min-h-screen bg-ivory mesh-bg noise-bg">
          <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(false)} />
          <div className="lg:pl-[260px] min-h-screen flex flex-col">
            <Header onMenuToggle={() => setSidebarOpen(true)} />
            <main className="flex-1 p-6 lg:p-8 relative z-10">{children}</main>
          </div>
        </div>
      </AppActionProvider>
    </HydrationGate>
  );
}
