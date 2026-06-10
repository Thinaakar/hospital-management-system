'use client';

import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const weekActivity = [
  { day: 'Mon', admissions: 14, discharges: 11, appointments: 52 },
  { day: 'Tue', admissions: 18, discharges: 9, appointments: 61 },
  { day: 'Wed', admissions: 12, discharges: 15, appointments: 48 },
  { day: 'Thu', admissions: 21, discharges: 13, appointments: 67 },
  { day: 'Fri', admissions: 16, discharges: 18, appointments: 58 },
  { day: 'Sat', admissions: 8, discharges: 6, appointments: 34 },
  { day: 'Sun', admissions: 6, discharges: 4, appointments: 22 },
];

function ActivityTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) {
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

export default function PatientActivityChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.5 }}
      className="glass-card-hover p-6 h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="section-heading">Patient Activity</h3>
          <p className="text-xs text-ivory-500 font-heading mt-1">Admissions, discharges & appointments this week</p>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-heading">
          <span className="flex items-center gap-1.5 text-ivory-500">
            <span className="w-2 h-2 rounded-full bg-primary" /> Admissions
          </span>
          <span className="flex items-center gap-1.5 text-ivory-500">
            <span className="w-2 h-2 rounded-full bg-gold" /> Discharges
          </span>
          <span className="flex items-center gap-1.5 text-ivory-500">
            <span className="w-2 h-2 rounded-full bg-blue-400" /> Appointments
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={weekActivity} barGap={2}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.06)" vertical={false} />
          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
          <Tooltip content={<ActivityTooltip />} />
          <Legend wrapperStyle={{ display: 'none' }} />
          <Bar dataKey="admissions" fill="#0F172A" radius={[4, 4, 0, 0]} name="Admissions" />
          <Bar dataKey="discharges" fill="#D4AF37" radius={[4, 4, 0, 0]} name="Discharges" />
          <Bar dataKey="appointments" fill="#60A5FA" radius={[4, 4, 0, 0]} name="Appointments" />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
