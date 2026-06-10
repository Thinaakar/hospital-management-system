'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, CalendarDays, DollarSign, Pill } from 'lucide-react';
import { useAnimatedCounter } from '@/hooks/use-animated-counter';
import { getAllPatients, getBillingStats, getTodaysAppointments } from '@/lib/data/hms-data';
import { getLowStockItems } from '@/lib/data/hms-records';
import { cn, formatCurrency } from '@/lib/utils';

interface KPICardProps {
  label: string;
  value: number;
  subtext: string;
  prefix?: string;
  icon: React.ReactNode;
  accentColor: string;
  index: number;
}

function KPICard({ label, value, subtext, prefix, icon, accentColor, index }: KPICardProps) {
  const animatedValue = useAnimatedCounter(value, 1800);
  const displayValue = prefix === '$' ? formatCurrency(animatedValue) : animatedValue.toLocaleString();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
      className="kpi-card group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn(
          'w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110',
          accentColor,
        )}>
          {icon}
        </div>
      </div>
      <p className="text-sm font-heading font-medium text-ivory-500 mb-1">{label}</p>
      <p className="text-3xl font-display font-bold text-primary tracking-tight">{displayValue}</p>
      <p className="text-xs text-ivory-400 font-heading mt-2">{subtext}</p>
    </motion.div>
  );
}

export default function KPICards() {
  const [stats, setStats] = useState({
    patients: 0,
    appointmentsToday: 0,
    collected: 0,
    lowStock: 0,
  });

  useEffect(() => {
    const billing = getBillingStats();
    setStats({
      patients: getAllPatients().length,
      appointmentsToday: getTodaysAppointments().length,
      collected: billing.paymentTotal,
      lowStock: getLowStockItems().length,
    });
  }, []);

  const cards = [
    {
      label: 'Total Patients',
      value: stats.patients,
      subtext: 'Registered in system',
      icon: <Users size={22} className="text-gold" />,
      accentColor: 'bg-gold/10',
    },
    {
      label: "Today's Appointments",
      value: stats.appointmentsToday,
      subtext: 'Booked for today',
      icon: <CalendarDays size={22} className="text-blue-500" />,
      accentColor: 'bg-blue-50',
    },
    {
      label: 'Total Collected',
      value: stats.collected,
      subtext: 'From all payments',
      prefix: '$',
      icon: <DollarSign size={22} className="text-success" />,
      accentColor: 'bg-success-50',
    },
    {
      label: 'Low Stock Items',
      value: stats.lowStock,
      subtext: 'Pharmacy alerts',
      icon: <Pill size={22} className="text-violet-500" />,
      accentColor: 'bg-violet-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {cards.map((card, i) => (
        <KPICard key={card.label} {...card} index={i} />
      ))}
    </div>
  );
}
