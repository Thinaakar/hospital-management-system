'use client';

import { motion } from 'framer-motion';
import { Bed, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

type BedStatus = 'Available' | 'Occupied' | 'Maintenance' | 'Reserved';
const statusColor: Record<BedStatus, { bg: string; ring: string; text: string }> = {
  Available: { bg: 'bg-success-50', ring: 'ring-success/30', text: 'text-success-600' },
  Occupied: { bg: 'bg-error-50', ring: 'ring-error/30', text: 'text-error-600' },
  Maintenance: { bg: 'bg-ivory-100', ring: 'ring-ivory-300', text: 'text-ivory-500' },
  Reserved: { bg: 'bg-warning-50', ring: 'ring-warning/30', text: 'text-warning-600' },
};

const wards = [
  { name: 'General Ward', beds: Array.from({ length: 20 }, (_, i) => ({ id: `GW-${i + 1}`, status: (i < 14 ? 'Occupied' : i < 17 ? 'Available' : i < 19 ? 'Reserved' : 'Maintenance') as BedStatus })) },
  { name: 'ICU', beds: Array.from({ length: 10 }, (_, i) => ({ id: `ICU-${i + 1}`, status: (i < 8 ? 'Occupied' : 'Available') as BedStatus })) },
  { name: 'Private Rooms', beds: Array.from({ length: 12 }, (_, i) => ({ id: `PR-${i + 1}`, status: (i < 6 ? 'Occupied' : i < 9 ? 'Available' : i < 11 ? 'Reserved' : 'Maintenance') as BedStatus })) },
  { name: 'Pediatric Ward', beds: Array.from({ length: 8 }, (_, i) => ({ id: `PW-${i + 1}`, status: (i < 4 ? 'Occupied' : 'Available') as BedStatus })) },
];

export default function BedManagementPage() {
  const totalBeds = wards.reduce((acc, w) => acc + w.beds.length, 0);
  const occupied = wards.reduce((acc, w) => acc + w.beds.filter((b) => b.status === 'Occupied').length, 0);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Bed Management</h1>
        <p className="text-sm text-ivory-500 font-heading mt-1">Real-time bed occupancy and allocation</p>
      </motion.div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[{ l: 'Total Beds', v: totalBeds, c: 'text-primary' }, { l: 'Occupied', v: occupied, c: 'text-error' }, { l: 'Available', v: totalBeds - occupied - 3, c: 'text-success' }, { l: 'Occupancy', v: `${Math.round((occupied / totalBeds) * 100)}%`, c: 'text-gold' }].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.06 }} className="glass-card p-4 text-center">
            <p className={cn('text-2xl font-display font-bold', s.c)}>{s.v}</p>
            <p className="text-[10px] text-ivory-500 font-heading mt-1">{s.l}</p>
          </motion.div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs font-heading">
        {(Object.entries(statusColor) as [BedStatus, typeof statusColor[BedStatus]][]).map(([k, v]) => (
          <div key={k} className="flex items-center gap-2">
            <span className={cn('w-3.5 h-3.5 rounded', v.bg, 'ring-1', v.ring)} />
            <span className="text-ivory-500">{k}</span>
          </div>
        ))}
      </div>

      {/* Ward Grids */}
      {wards.map((ward, wi) => (
        <motion.div key={ward.name} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 + wi * 0.08 }} className="glass-card p-6">
          <h3 className="font-heading font-semibold text-primary mb-4">{ward.name}</h3>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {ward.beds.map((bed) => {
              const style = statusColor[bed.status];
              return (
                <div key={bed.id} title={`${bed.id} — ${bed.status}`}
                  className={cn('aspect-square rounded-xl flex flex-col items-center justify-center cursor-pointer ring-1 transition-all hover:scale-105 hover:shadow-md', style.bg, style.ring)}>
                  <Bed size={14} className={style.text} />
                  <span className={cn('text-[9px] font-heading font-bold mt-0.5', style.text)}>{bed.id}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
