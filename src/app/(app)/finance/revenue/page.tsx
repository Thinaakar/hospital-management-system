'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, TrendingUp } from 'lucide-react';
import { ClientOnly } from '@/components/ui/client-only';
import { getBillingStats } from '@/lib/data/hms-data';
import { mockDepartmentPerformance, mockRevenueData } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';

const departmentRevenue = mockDepartmentPerformance.map((d) => ({
  department: d.department,
  revenue: d.revenue,
  expenses: Math.round(d.revenue * 0.45),
}));

export default function RevenueAnalyticsPage() {
  const [stats, setStats] = useState({ totalInvoiced: 0, outstanding: 0, paymentTotal: 0, pharmacyToday: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setStats(getBillingStats());
    setMounted(true);
  }, []);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Revenue</h1>
        <p className="text-sm text-ivory-500 font-heading mt-1">
          Financial analytics — live totals from billing; charts use sample trend data
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Invoiced', value: stats.totalInvoiced, icon: <DollarSign className="text-gold" /> },
          { label: 'Collected', value: stats.paymentTotal, icon: <TrendingUp className="text-success" /> },
          { label: 'Outstanding', value: stats.outstanding, icon: <DollarSign className="text-warning" /> },
          { label: 'Pharmacy Today', value: stats.pharmacyToday, icon: <DollarSign className="text-violet-500" /> },
        ].map((s) => (
          <div key={s.label} className="glass-card p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-ivory-100 flex items-center justify-center shrink-0">{s.icon}</div>
            <div>
              <p className="text-lg font-display font-bold text-primary">
                {mounted ? formatCurrency(s.value) : '—'}
              </p>
              <p className="text-xs font-heading font-semibold text-ivory-500 mt-0.5">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card-hover p-6">
        <h3 className="section-heading mb-1">Annual Revenue Trend</h3>
        <p className="text-xs text-ivory-500 font-heading mb-6">Sample FY data for dashboard visualization</p>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={mockRevenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.06)" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} tickFormatter={(v) => `$${v / 1000}K`} />
            <Tooltip formatter={(v) => formatCurrency(Number(v))} />
            <Bar dataKey="revenue" fill="#D4AF37" radius={[6, 6, 0, 0]} name="Revenue" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card-hover p-6">
        <h3 className="section-heading mb-6">Department Revenue</h3>
        <ClientOnly fallback={<div className="h-64 animate-pulse bg-ivory-100 rounded-xl" />}>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={departmentRevenue} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.06)" horizontal={false} />
              <XAxis type="number" tickFormatter={(v) => `$${v / 1000}K`} />
              <YAxis type="category" dataKey="department" width={100} tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v) => formatCurrency(Number(v))} />
              <Bar dataKey="revenue" fill="#1E293B" radius={[0, 6, 6, 0]} name="Revenue" />
            </BarChart>
          </ResponsiveContainer>
        </ClientOnly>
      </motion.div>
    </div>
  );
}
