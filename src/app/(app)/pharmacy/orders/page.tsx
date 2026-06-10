'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Search, Plus, FileText, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ModuleCreateButton } from '@/components/ui/module-create-button';

interface PurchaseOrder {
  id: string;
  supplier: string;
  items: string;
  totalCost: number;
  orderDate: string;
  expectedDate: string;
  status: 'Draft' | 'Sent' | 'Approved' | 'Delivered';
}

const mockOrders: PurchaseOrder[] = [
  { id: 'PO-7001', supplier: 'Pfizer Bio Inc.', items: 'Amoxicillin 500mg x 10,000 Caps', totalCost: 4500.00, orderDate: 'Jun 2, 2026', expectedDate: 'Jun 12, 2026', status: 'Approved' },
  { id: 'PO-7002', supplier: 'Roche Pharmaceuticals', items: 'Morphine Sulfate 10mg x 500 Vials', totalCost: 6250.00, orderDate: 'Jun 5, 2026', expectedDate: 'Jun 15, 2026', status: 'Sent' },
  { id: 'PO-7003', supplier: 'Novartis Ltd.', items: 'Metformin 850mg x 5,000 Tabs', totalCost: 1400.00, orderDate: 'May 28, 2026', expectedDate: 'Jun 5, 2026', status: 'Delivered' }
];

export default function PurchaseOrdersPage() {
  const [search, setSearch] = useState('');

  const filtered = mockOrders.filter(o => o.supplier.toLowerCase().includes(search.toLowerCase()) || o.items.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Purchases</h1>
          <p className="text-sm text-ivory-500 font-heading mt-1">Pharmacy procurement, purchase request orders, and inventory restocking</p>
        </div>
        <ModuleCreateButton preset="purchaseOrder">
          <Plus size={16} /> Create Purchase Order
        </ModuleCreateButton>
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card p-4">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text" placeholder="Search purchase orders..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-premium pl-10"
          />
        </div>
      </motion.div>

      {/* Registry */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="glass-card overflow-hidden">
        <table className="table-premium">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Supplier</th>
              <th>Items & Description</th>
              <th>Total Cost</th>
              <th>Order Date</th>
              <th>Expected ETA</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((order) => (
              <tr key={order.id}>
                <td><span className="font-mono text-xs font-semibold text-primary">{order.id}</span></td>
                <td className="text-sm font-heading font-semibold text-primary">{order.supplier}</td>
                <td className="text-sm text-primary max-w-xs truncate" title={order.items}>{order.items}</td>
                <td className="text-sm font-heading font-semibold text-primary">${order.totalCost.toFixed(2)}</td>
                <td className="text-sm text-ivory-500 font-heading">{order.orderDate}</td>
                <td className="text-sm text-ivory-500 font-heading">{order.expectedDate}</td>
                <td>
                  <span className={cn('badge text-[10px] font-heading font-semibold uppercase tracking-wider',
                    order.status === 'Delivered' ? 'badge-success' :
                    order.status === 'Approved' ? 'badge-gold' : 'badge-warning'
                  )}>{order.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
