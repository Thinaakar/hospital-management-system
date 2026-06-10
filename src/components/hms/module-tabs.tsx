'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import type { ModuleTab } from '@/lib/navigation/modules';

interface ModuleTabsProps {
  tabs: ModuleTab[];
}

export function ModuleTabs({ tabs }: ModuleTabsProps) {
  const pathname = usePathname();

  if (tabs.length <= 1) return null;

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav className="flex flex-wrap gap-1 p-1 rounded-xl bg-ivory-50/80 border border-ivory-200/60 w-fit max-w-full overflow-x-auto">
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          className={cn(
            'px-3.5 py-2 rounded-lg text-xs font-heading font-semibold whitespace-nowrap transition-all',
            isActive(tab.href)
              ? 'bg-white text-brand-700 shadow-sm border border-brand-100'
              : 'text-ivory-500 hover:text-primary hover:bg-white/60',
          )}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
