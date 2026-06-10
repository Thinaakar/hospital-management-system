'use client';

import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { mockRevenueData, patientTrendsData, mockDepartmentPerformance, appointmentStatsData } from '@/lib/mock-data';

const cardVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: 0.3 + i * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }
  }),
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

function ChartTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload) return null;
  return (
    <div className="glass-premium rounded-xl px-4 py-3 shadow-glass text-xs">
      <p className="font-heading font-semibold text-primary mb-1.5">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2 py-0.5">
          <span className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span className="text-ivory-500">{entry.name}:</span>
          <span className="font-semibold text-primary">${(entry.value / 1000).toFixed(0)}K</span>
        </div>
      ))}
    </div>
  );
}

function PatientTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload) return null;
  return (
    <div className="glass-premium rounded-xl px-4 py-3 shadow-glass text-xs">
      <p className="font-heading font-semibold text-primary mb-1.5">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2 py-0.5">
          <span className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span className="text-ivory-500">{entry.name}:</span>
          <span className="font-semibold text-primary">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export function RevenueChart() {
  return (
    <motion.div custom={0} variants={cardVariant} initial="hidden" animate="visible" className="glass-card-hover p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="section-heading">Revenue Analytics</h3>
          <p className="text-xs text-ivory-500 font-heading mt-1">Monthly revenue breakdown</p>
        </div>
        <div className="badge-gold">+15.3% YoY</div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={mockRevenueData}>
          <defs>
            <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.06)" vertical={false} />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} tickFormatter={(v) => `$${v / 1000}K`} />
          <Tooltip content={<ChartTooltip />} />
          <Area type="monotone" dataKey="revenue" stroke="#D4AF37" strokeWidth={2.5} fill="url(#revenueGrad)" name="Revenue" />
          <Area type="monotone" dataKey="profit" stroke="#10B981" strokeWidth={2} fill="url(#profitGrad)" name="Profit" />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

export function PatientTrendsChart() {
  return (
    <motion.div custom={1} variants={cardVariant} initial="hidden" animate="visible" className="glass-card-hover p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="section-heading">Patient Trends</h3>
          <p className="text-xs text-ivory-500 font-heading mt-1">Admission & discharge overview</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={patientTrendsData} barGap={2}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.06)" vertical={false} />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
          <Tooltip content={<PatientTooltip />} />
          <Bar dataKey="admitted" fill="#0F172A" radius={[4, 4, 0, 0]} name="Admitted" />
          <Bar dataKey="discharged" fill="#D4AF37" radius={[4, 4, 0, 0]} name="Discharged" />
          <Bar dataKey="outpatient" fill="#CBD5E1" radius={[4, 4, 0, 0]} name="Outpatient" />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

export function DepartmentPerformanceChart() {
  return (
    <motion.div custom={2} variants={cardVariant} initial="hidden" animate="visible" className="glass-card-hover p-6">
      <div className="mb-6">
        <h3 className="section-heading">Department Performance</h3>
        <p className="text-xs text-ivory-500 font-heading mt-1">Satisfaction & occupancy rates</p>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={mockDepartmentPerformance} layout="vertical" barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.06)" horizontal={false} />
          <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} domain={[0, 100]} />
          <YAxis dataKey="department" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} width={90} />
          <Tooltip content={<PatientTooltip />} />
          <Bar dataKey="satisfaction" fill="#D4AF37" radius={[0, 4, 4, 0]} name="Satisfaction" barSize={14} />
          <Bar dataKey="occupancy" fill="#1E293B" radius={[0, 4, 4, 0]} name="Occupancy" barSize={14} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

export function AppointmentStatsChart() {
  return (
    <motion.div custom={3} variants={cardVariant} initial="hidden" animate="visible" className="glass-card-hover p-6">
      <div className="mb-6">
        <h3 className="section-heading">Appointment Analytics</h3>
        <p className="text-xs text-ivory-500 font-heading mt-1">Distribution by type</p>
      </div>
      <div className="flex items-center justify-center">
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={appointmentStatsData}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={110}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {appointmentStatsData.map((entry, i) => (
                <Cell key={i} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip content={<PatientTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-3 gap-2 mt-4">
        {appointmentStatsData.map((item) => (
          <div key={item.name} className="flex items-center gap-2 text-xs">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: item.fill }} />
            <span className="text-ivory-500 truncate">{item.name}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
