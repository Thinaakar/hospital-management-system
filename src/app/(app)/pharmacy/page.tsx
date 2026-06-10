'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Pill, Search, Package, AlertTriangle, Plus, ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ModuleCreateButton } from '@/components/ui/module-create-button';

const medications = [
  { id: 'MED001', name: 'Amoxicillin 500mg', category: 'Antibiotic', stock: 2450, minStock: 500, unit: 'Capsules', price: 0.45, status: 'In Stock' },
  { id: 'MED002', name: 'Lisinopril 10mg', category: 'ACE Inhibitor', stock: 1800, minStock: 400, unit: 'Tablets', price: 0.32, status: 'In Stock' },
  { id: 'MED003', name: 'Metformin 850mg', category: 'Antidiabetic', stock: 320, minStock: 500, unit: 'Tablets', price: 0.28, status: 'Low Stock' },
  { id: 'MED004', name: 'Omeprazole 20mg', category: 'Proton Pump Inhibitor', stock: 1200, minStock: 300, unit: 'Capsules', price: 0.55, status: 'In Stock' },
  { id: 'MED005', name: 'Morphine Sulfate 10mg', category: 'Opioid Analgesic', stock: 85, minStock: 100, unit: 'Vials', price: 12.50, status: 'Low Stock' },
  { id: 'MED006', name: 'Surgical Gloves (L)', category: 'Medical Supply', stock: 45, minStock: 200, unit: 'Boxes', price: 8.99, status: 'Critical' },
];

const statusStyle: Record<string, string> = {
  'In Stock': 'badge-success', 'Low Stock': 'badge-warning', Critical: 'badge-error',
};

export default function PharmacyPage() {
  const [search, setSearch] = useState('');

  const filtered = medications.filter(med => med.name.toLowerCase().includes(search.toLowerCase()) || med.category.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Inventory</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Pharmacy medication inventory levels and dispensing records</p>
        </div>
        <ModuleCreateButton preset="medication">
          <Plus size={16} /> Add Medication
        </ModuleCreateButton>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[{ label: 'Total Medications', value: '1,248', icon: <Pill size={16} /> }, { label: 'In Stock', value: '1,180', icon: <Package size={16} className="text-success" /> }, { label: 'Low Stock', value: '52', icon: <ArrowDown size={16} className="text-warning" /> }, { label: 'Critical', value: '16', icon: <AlertTriangle size={16} className="text-error" /> }].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.06 }} className="glass-card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-ivory-100 flex items-center justify-center text-ivory-500">{s.icon}</div>
            <div>
              <p className="text-lg font-display font-bold text-primary">{s.value}</p>
              <p className="text-[10px] text-ivory-500 font-heading">{s.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text" placeholder="Search medications..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-premium pl-10"
          />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="glass-card overflow-hidden">
        <table className="table-premium">
          <thead><tr><th>Medication</th><th>Category</th><th>Stock</th><th>Min Level</th><th>Unit Price</th><th>Status</th></tr></thead>
          <tbody>
            {filtered.map((med) => (
              <tr key={med.id} className="cursor-pointer">
                <td>
                  <div>
                    <p className="text-sm font-heading font-semibold text-primary">{med.name}</p>
                    <p className="text-[10px] text-ivory-400 font-mono">{med.id}</p>
                  </div>
                </td>
                <td className="text-sm text-ivory-500">{med.category}</td>
                <td className="text-sm font-heading font-semibold text-primary">{med.stock.toLocaleString()} <span className="text-ivory-400 font-normal">{med.unit}</span></td>
                <td className="text-sm text-ivory-500">{med.minStock}</td>
                <td className="text-sm font-heading font-semibold">${med.price.toFixed(2)}</td>
                <td><span className={statusStyle[med.status] || 'badge-gold'}>{med.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
