'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { getAllDoctors } from '@/lib/data/hms-data';
import type { Doctor } from '@/lib/types';

export default function RecentDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  useEffect(() => {
    setDoctors(getAllDoctors());
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25, duration: 0.5 }}
      className="glass-card-hover p-6"
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="section-heading">Doctors</h3>
          <p className="text-xs text-ivory-500 font-heading mt-1">Clinical staff on roster</p>
        </div>
        <Link
          href="/admin/doctors"
          className="text-xs font-heading font-semibold text-gold hover:text-gold-600 transition-colors"
        >
          View all
        </Link>
      </div>

      <div className="space-y-3">
        {doctors.map((doctor) => (
          <Link
            key={doctor.id}
            href="/admin/doctors"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-ivory-100/40 transition-colors group"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-700 font-heading font-bold text-sm shrink-0">
              {doctor.name.replace('Dr. ', '').charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-heading font-semibold text-primary group-hover:text-brand-700 truncate">
                {doctor.name}
              </p>
              <p className="text-xs text-ivory-500 truncate">{doctor.specialization}</p>
            </div>
            <div className="flex items-center gap-1 text-xs text-gold shrink-0">
              <Star size={12} fill="currentColor" />
              {doctor.rating.toFixed(1)}
            </div>
          </Link>
        ))}
      </div>
    </motion.div>
  );
}
