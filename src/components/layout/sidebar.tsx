'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Stethoscope,
  UserRound,
  Pill,
  BarChart3,
  Settings,
  Activity,
  LogOut,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { clearSession } from '@/lib/auth/demo-users';
import { isSidebarActive, SIDEBAR_ITEMS } from '@/lib/navigation/modules';

const ICONS: Record<string, React.ReactNode> = {
  Dashboard: <LayoutDashboard size={20} />,
  Patients: <Users size={20} />,
  Appointments: <CalendarDays size={20} />,
  Doctors: <UserRound size={20} />,
  Clinical: <Stethoscope size={20} />,
  Pharmacy: <Pill size={20} />,
  Reports: <BarChart3 size={20} />,
  Administration: <Settings size={20} />,
};

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname();

  const mainItems = SIDEBAR_ITEMS.filter((item) => item.label !== 'Administration');
  const adminItem = SIDEBAR_ITEMS.find((item) => item.label === 'Administration');

  const linkClass = (active: boolean) =>
    cn(
      'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-heading font-medium transition-all',
      active ? 'bg-white/15 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white',
    );

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-40 lg:hidden"
            onClick={onToggle}
          />
        )}
      </AnimatePresence>

      <aside
        className={cn(
          'fixed top-0 left-0 z-50 h-screen flex flex-col w-[260px]',
          'bg-sidebar-gradient border-r border-charcoal/40 shadow-sidebar',
          'transition-transform duration-300 ease-out',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/10">
          <Link href="/dashboard" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
              <Activity size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-base font-display font-bold text-white tracking-wide">MEDIXA</h1>
              <p className="text-[10px] font-heading text-white/60 tracking-wider uppercase">HMS Admin</p>
            </div>
          </Link>
          <button
            type="button"
            suppressHydrationWarning
            onClick={onToggle}
            className="lg:hidden text-white/60 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-2.5 space-y-0.5">
          {mainItems.map((item) => {
            const active = isSidebarActive(pathname, item.prefixes);
            return (
              <Link key={item.label} href={item.href} className={linkClass(active)}>
                {ICONS[item.label]}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {adminItem && (
          <div className="px-2.5 pb-2 border-t border-white/10 pt-2">
            <Link
              href={adminItem.href}
              className={linkClass(isSidebarActive(pathname, adminItem.prefixes))}
            >
              {ICONS[adminItem.label]}
              <span>{adminItem.label}</span>
            </Link>
          </div>
        )}

        <div className="p-3 border-t border-white/10">
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => {
              clearSession();
              window.location.href = '/login';
            }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all text-sm font-heading"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
