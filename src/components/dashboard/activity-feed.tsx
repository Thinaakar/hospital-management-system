'use client';

import { motion } from 'framer-motion';
import { UserPlus, CalendarCheck, Pill, FlaskConical, Clock, CreditCard } from 'lucide-react';
import { mockActivities } from '@/lib/mock-data';
import { getRelativeTime, cn } from '@/lib/utils';

const typeMeta: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
  registration: { icon: <UserPlus size={16} />, color: 'text-blue-500', bg: 'bg-blue-50' },
  appointment: { icon: <CalendarCheck size={16} />, color: 'text-gold', bg: 'bg-gold-50' },
  prescription: { icon: <Pill size={16} />, color: 'text-cyan-600', bg: 'bg-cyan-50' },
  lab: { icon: <FlaskConical size={16} />, color: 'text-violet-500', bg: 'bg-violet-50' },
  pharmacy: { icon: <Pill size={16} />, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  payment: { icon: <CreditCard size={16} />, color: 'text-success', bg: 'bg-success-50' },
};

export default function ActivityFeed() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="glass-card-hover p-6 h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="section-heading">Recent Activities</h3>
          <p className="text-xs text-ivory-500 font-heading mt-1">Latest updates across the hospital</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-ivory-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          Live
        </div>
      </div>

      <div className="space-y-1">
        {mockActivities.map((activity, i) => {
          const meta = typeMeta[activity.type] ?? typeMeta.appointment;
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + i * 0.04 }}
              className="flex items-start gap-3 p-3 rounded-xl hover:bg-ivory-100/30 transition-colors"
            >
              <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center shrink-0', meta.bg, meta.color)}>
                {meta.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-heading font-medium text-primary">{activity.title}</p>
                <p className="text-xs text-ivory-500 mt-0.5 line-clamp-1">{activity.description}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <Clock size={10} className="text-ivory-400" />
                  <span className="text-[10px] text-ivory-400">{getRelativeTime(activity.timestamp)}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
