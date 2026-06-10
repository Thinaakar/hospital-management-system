'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppActions } from '@/components/ui/app-action-provider';
import {
  Search, Bell, Menu, Command,
  ChevronDown, Check, Clock, AlertTriangle, Info, CheckCircle2, XCircle, LogOut
} from 'lucide-react';
import { cn, getGreeting, getRelativeTime } from '@/lib/utils';
import { clearSession } from '@/lib/auth/demo-users';
import { mockNotifications } from '@/lib/mock-data';
import type { Notification } from '@/lib/types';

interface HeaderProps {
  onMenuToggle: () => void;
}

const notifIcon: Record<Notification['type'], React.ReactNode> = {
  info: <Info size={16} className="text-blue-500" />,
  success: <CheckCircle2 size={16} className="text-success" />,
  warning: <AlertTriangle size={16} className="text-warning" />,
  error: <XCircle size={16} className="text-error" />,
};

export default function Header({ onMenuToggle }: HeaderProps) {
  const router = useRouter();
  const { toast } = useAppActions();
  const [showNotifs, setShowNotifs] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [greeting, setGreeting] = useState('Welcome');
  const [today, setToday] = useState('');
  const notifRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const unread = mockNotifications.filter((n) => !n.isRead).length;

  const handleSearch = () => {
    const q = searchQuery.trim();
    if (!q) return;
    setShowSearch(false);
    setSearchQuery('');
    toast(`Searching for "${q}"`, 'info');
    router.push('/patients');
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifs(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    setGreeting(getGreeting());
    setToday(
      new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    );
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowSearch(true);
        setTimeout(() => searchRef.current?.focus(), 100);
      }
      if (e.key === 'Escape') setShowSearch(false);
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-[72px] bg-white/80 backdrop-blur-xl border-b border-ivory-200/60">
      <div className="flex items-center justify-between h-full px-6 lg:px-8">
        {/* Left */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            suppressHydrationWarning
            onClick={onMenuToggle}
            className="lg:hidden p-2 rounded-xl hover:bg-ivory-100 transition-colors text-primary"
          >
            <Menu size={20} />
          </button>
          <div className="hidden sm:block">
            <h2 className="text-lg font-display font-semibold text-primary" suppressHydrationWarning>
              {greeting}, <span className="text-gradient-gold">Dr. Mitchell</span>
            </h2>
            <p className="text-xs text-ivory-500 font-heading mt-0.5" suppressHydrationWarning>
              {today || '\u00A0'}
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {/* Hospital Status */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-success-50 border border-success/20">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-xs font-heading font-medium text-success-600">All Systems Active</span>
          </div>

          {/* Search */}
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => { setShowSearch(true); setTimeout(() => searchRef.current?.focus(), 100); }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-ivory-100/80 hover:bg-ivory-200/60 border border-ivory-200/50 transition-all duration-200 group"
          >
            <Search size={16} className="text-ivory-400 group-hover:text-ivory-500" />
            <span className="text-sm text-ivory-400 hidden sm:inline">Search...</span>
            <kbd className="hidden md:flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white text-[10px] font-heading font-semibold text-ivory-400 border border-ivory-200/60">
              <Command size={10} /> K
            </kbd>
          </button>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setShowNotifs(!showNotifs)}
              className="relative p-2.5 rounded-xl hover:bg-ivory-100 transition-colors"
            >
              <Bell size={20} className="text-ivory-500" />
              {unread > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-error text-[10px] font-bold text-white flex items-center justify-center">
                  {unread}
                </span>
              )}
            </button>

            <AnimatePresence>
              {showNotifs && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-[380px] glass-premium rounded-2xl shadow-glass-lg overflow-hidden"
                >
                  <div className="flex items-center justify-between px-5 py-4 border-b border-ivory-200/40">
                    <h3 className="font-heading font-semibold text-primary text-sm">Notifications</h3>
                    <span className="badge-gold">{unread} new</span>
                  </div>
                  <div className="max-h-[360px] overflow-y-auto">
                    {mockNotifications.map((notif) => (
                      <button
                        type="button"
                        key={notif.id}
                        onClick={() => {
                          toast(notif.title, 'info');
                          setShowNotifs(false);
                          router.push('/admin/notifications');
                        }}
                        className={cn(
                          'w-full text-left flex gap-3 px-5 py-4 border-b border-ivory-100/40 hover:bg-ivory-100/30 transition-colors cursor-pointer',
                          !notif.isRead && 'bg-gold-50/30'
                        )}
                      >
                        <div className="mt-0.5">{notifIcon[notif.type]}</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-heading font-medium text-primary">{notif.title}</p>
                          <p className="text-xs text-ivory-500 mt-0.5 line-clamp-2">{notif.message}</p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <Clock size={10} className="text-ivory-400" />
                            <span className="text-[10px] text-ivory-400">{getRelativeTime(notif.timestamp)}</span>
                            <span className="text-[10px] text-ivory-400">• {notif.source}</span>
                          </div>
                        </div>
                        {!notif.isRead && <span className="w-2 h-2 rounded-full bg-gold mt-2 shrink-0" />}
                      </button>
                    ))}
                  </div>
                  <div className="px-5 py-3 border-t border-ivory-200/40 text-center">
                    <Link
                      href="/admin/notifications"
                      onClick={() => setShowNotifs(false)}
                      className="text-xs font-heading font-semibold text-gold hover:text-gold-600 transition-colors"
                    >
                      View All Notifications
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile + Logout */}
          <div className="flex items-center gap-2 pl-3 border-l border-ivory-200/50">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gold to-gold-600 flex items-center justify-center text-primary font-heading font-bold text-xs">
              JM
            </div>
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => { clearSession(); window.location.href = '/login'; }}
              title="Sign Out"
              className="p-2 rounded-xl text-ivory-400 hover:text-error hover:bg-error/10 transition-all duration-200"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Command Search Modal */}
      <AnimatePresence>
        {showSearch && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-50"
              onClick={() => setShowSearch(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.15 }}
              className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-lg z-50"
            >
              <div className="glass-premium rounded-2xl shadow-glass-xl overflow-hidden mx-4">
                <div className="flex items-center gap-3 px-5 py-4 border-b border-ivory-200/40">
                  <Search size={20} className="text-ivory-400" />
                  <input
                    ref={searchRef}
                    type="text"
                    suppressHydrationWarning
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSearch();
                    }}
                    placeholder="Search patients, doctors, departments..."
                    className="flex-1 bg-transparent text-primary text-sm font-body placeholder-ivory-400 outline-none"
                  />
                  <kbd className="px-2 py-0.5 rounded bg-ivory-100 text-[10px] font-heading font-semibold text-ivory-400 border border-ivory-200/60">
                    ESC
                  </kbd>
                </div>
                <div className="p-5 text-center">
                  <p className="text-sm text-ivory-400 font-heading">Start typing to search across all modules...</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
