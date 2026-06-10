'use client';

import { motion } from 'framer-motion';
import { FileBarChart, Clock, CheckCircle2, FlaskConical, ScanLine } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function DiagnosticAnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Diagnostic Analytics</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Diagnostic volumes, machine uptime logs, and reporting turnaround times</p>
        </div>
      </motion.div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { l: 'Avg Lab Turnaround', v: '42 mins', sub: 'Sample to report release' },
          { l: 'Avg Radiology Turnaround', v: '1.2 hours', sub: 'Scan completion to signoff' },
          { l: 'Total Diagnostic Tests', v: '1,450', sub: 'Processed this month' },
          { l: 'Report Accuracy Rate', v: '99.8%', sub: 'Within margin of safety' }
        ].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }} className="glass-card p-5">
            <p className="text-2xl font-display font-bold text-primary">{s.v}</p>
            <p className="text-xs font-heading font-semibold text-ivory-500 mt-1">{s.l}</p>
            <p className="text-[10px] text-ivory-400 mt-0.5">{s.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Lab Performance */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="glass-card p-6 space-y-4">
          <h3 className="section-heading text-base flex items-center gap-2">
            <FlaskConical size={18} className="text-gold" /> Laboratory Performance Overview
          </h3>
          <div className="space-y-3">
            {[
              { test: 'Complete Blood Count (CBC)', count: 450, tat: '18m', ok: true },
              { test: 'Lipid Profile Panels', count: 320, tat: '32m', ok: true },
              { test: 'Metabolic & Electrolyte', count: 280, tat: '24m', ok: true },
              { test: 'Cardiac Enzymes', count: 180, tat: '12m', ok: true }
            ].map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-xl border border-ivory-200/50 bg-ivory-100/30 flex justify-between items-center text-xs">
                <div>
                  <p className="font-heading font-bold text-primary">{item.test}</p>
                  <p className="text-[10px] text-ivory-500 mt-0.5">Volume: {item.count} tests</p>
                </div>
                <div className="text-right">
                  <p className="font-mono font-bold text-primary">{item.tat}</p>
                  <p className="text-[9px] text-ivory-400 font-heading">Avg TAT</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Radiology Performance */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="glass-card p-6 space-y-4">
          <h3 className="section-heading text-base flex items-center gap-2">
            <ScanLine size={18} className="text-gold" /> Radiology Machine & Scan Statistics
          </h3>
          <div className="space-y-3">
            {[
              { type: 'MRI Brain / Spine', count: 88, uptime: '99.2%', machine: 'MRI-01' },
              { type: 'CT Chest / Abdomen', count: 142, uptime: '98.5%', machine: 'CT-01' },
              { type: 'X-Ray Chest / Extremity', count: 310, uptime: '100%', machine: 'XR-01' },
              { type: 'Ultrasound Vitals / Organ', count: 115, uptime: '99.5%', machine: 'US-01' }
            ].map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-xl border border-ivory-200/50 bg-ivory-100/30 flex justify-between items-center text-xs">
                <div>
                  <p className="font-heading font-bold text-primary">{item.type}</p>
                  <p className="text-[10px] text-ivory-500 mt-0.5">Machine: {item.machine}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono font-bold text-emerald-600">{item.uptime}</p>
                  <p className="text-[9px] text-ivory-400 font-heading">Uptime</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
