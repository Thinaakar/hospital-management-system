'use client';

import { motion } from 'framer-motion';
import { Package, AlertTriangle, Plus, Search, RefreshCw } from 'lucide-react';
import { CreateButton, ExportButton } from '@/components/ui/action-buttons';
import { cn } from '@/lib/utils';

const inventoryItems = [
  { id: 'INV-101', name: 'Syringes 5ml', category: 'Surgical Supplies', stock: 12500, minStock: 2000, status: 'Sufficient', price: 0.15 },
  { id: 'INV-102', name: 'Defibrillator Pads', category: 'ICU Equipment', stock: 45, minStock: 50, status: 'Low Stock', price: 45.0 },
  { id: 'INV-103', name: 'N95 Respirators', category: 'PPE', stock: 800, minStock: 1000, status: 'Low Stock', price: 1.25 },
  { id: 'INV-104', name: 'Saline Bags 1L', category: 'IV Fluids', stock: 3200, minStock: 800, status: 'Sufficient', price: 4.5 },
  { id: 'INV-105', name: 'Surgical Gowns (M)', category: 'PPE', stock: 120, minStock: 500, status: 'Critical', price: 6.8 },
  { id: 'INV-106', name: 'Suture Silk 3-0', category: 'Surgical Supplies', stock: 950, minStock: 300, status: 'Sufficient', price: 2.1 },
];

const statusColor: Record<string, { bg: string }> = {
  Sufficient: { bg: 'bg-success-50 text-success-600', },
  'Low Stock': { bg: 'bg-warning-50 text-warning-600' },
  Critical: { bg: 'bg-error-50 text-error-600' },
};

export default function InventoryPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Medical Inventory</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Hospital supplies, equipment parts, and surgical inventory</p>
        </div>
        <div className="flex gap-2 self-start">
          <ExportButton
            filename="reorder-sheet.csv"
            headers={['SKU', 'Item Name', 'Category', 'Stock Qty', 'Min Level', 'Unit Cost', 'Status']}
            rows={inventoryItems.map((item) => [
              item.id,
              item.name,
              item.category,
              item.stock.toString(),
              item.minStock.toString(),
              item.price.toFixed(2),
              item.status,
            ])}
            className="flex items-center gap-1.5 text-xs"
          >
            <RefreshCw size={14} /> Reorder Sheet
          </ExportButton>
          <CreateButton
            title="Add Inventory Item"
            description="Register a new SKU in the medical inventory"
            submitLabel="Add Item"
            successMessage="Inventory item added successfully"
            fields={[
              { name: 'name', label: 'Item Name', placeholder: 'e.g. Syringes 5ml', required: true },
              { name: 'category', label: 'Category', placeholder: 'Surgical Supplies, PPE, etc.', required: true },
              { name: 'stock', label: 'Initial Stock', type: 'number', placeholder: '0', required: true },
              { name: 'minStock', label: 'Minimum Level', type: 'number', placeholder: '0', required: true },
            ]}
            className="text-xs"
          >
            <Plus size={14} /> Add Item
          </CreateButton>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[{ l: 'Total SKU', v: '3,480' }, { l: 'In Stock Value', v: '$412,890' }, { l: 'Low SKU Warning', v: '18', c: 'text-warning' }, { l: 'Critical Shortage', v: '5', c: 'text-error' }].map((s, i) => (
          <motion.div key={s.l} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.06 }} className="glass-card p-4 text-center">
            <p className={cn('text-2xl font-display font-bold', s.c || 'text-primary')}>{s.v}</p>
            <p className="text-[10px] text-ivory-500 font-heading mt-1">{s.l}</p>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="glass-card overflow-hidden">
        <div className="px-6 py-4 border-b border-ivory-200/40 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-72">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ivory-400" />
            <input type="text" placeholder="Search inventory items..." className="input-premium pl-9 py-1.5 text-xs" />
          </div>
        </div>
        <table className="table-premium">
          <thead><tr><th>SKU</th><th>Item Name</th><th>Category</th><th>Stock Qty</th><th>Min Level</th><th>Unit Cost</th><th>Status</th></tr></thead>
          <tbody>
            {inventoryItems.map((item) => {
              const style = statusColor[item.status] || statusColor['Sufficient'];
              return (
                <tr key={item.id}>
                  <td><span className="font-mono text-xs font-semibold text-primary">{item.id}</span></td>
                  <td className="text-sm font-heading font-semibold text-primary">{item.name}</td>
                  <td className="text-sm text-ivory-500">{item.category}</td>
                  <td className="text-sm font-heading font-semibold text-primary">{item.stock.toLocaleString()}</td>
                  <td className="text-sm text-ivory-500">{item.minStock.toLocaleString()}</td>
                  <td className="text-sm text-ivory-500">${item.price.toFixed(2)}</td>
                  <td>
                    <span className={cn('text-[10px] font-heading font-semibold px-2 py-0.5 rounded-full', style.bg)}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
