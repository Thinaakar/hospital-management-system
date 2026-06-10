'use client';

import { useEffect, useState } from 'react';
import { AlertTriangle, Package, Pill } from 'lucide-react';
import {
  getInventory,
  getLowStockItems,
  getStockStatus,
  removeClinicalRecord,
} from '@/lib/data/hms-records';
import type { MedicineInventory } from '@/lib/types';
import { ModuleListPage } from '@/components/hms/module-list-page';
import { ClientOnly } from '@/components/ui/client-only';
import { cn, formatCurrency } from '@/lib/utils';

const statusStyle: Record<string, string> = {
  'In Stock': 'badge-success',
  'Low Stock': 'badge-warning',
  Critical: 'badge-error',
};

function InventoryStats() {
  const [stats, setStats] = useState({ total: 0, low: 0, critical: 0 });

  useEffect(() => {
    const items = getInventory();
    const low = getLowStockItems();
    setStats({
      total: items.length,
      low: low.length,
      critical: low.filter((i) => getStockStatus(i) === 'Critical').length,
    });
  }, []);

  return (
    <ClientOnly fallback={<div className="grid grid-cols-3 gap-4 h-20 animate-pulse" />}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-4 flex items-center gap-3">
          <Pill size={18} className="text-brand-600" />
          <div>
            <p className="text-lg font-bold text-primary">{stats.total}</p>
            <p className="text-xs text-ivory-500">Total items</p>
          </div>
        </div>
        <div className="glass-card p-4 flex items-center gap-3">
          <Package size={18} className="text-warning" />
          <div>
            <p className="text-lg font-bold text-primary">{stats.low}</p>
            <p className="text-xs text-ivory-500">Low stock alerts</p>
          </div>
        </div>
        <div className="glass-card p-4 flex items-center gap-3">
          <AlertTriangle size={18} className="text-error" />
          <div>
            <p className="text-lg font-bold text-primary">{stats.critical}</p>
            <p className="text-xs text-ivory-500">Critical</p>
          </div>
        </div>
      </div>
    </ClientOnly>
  );
}

export default function PharmacyInventoryPage() {
  return (
    <ModuleListPage<MedicineInventory>
      title="Medicine Inventory"
      description="Track stock levels and receive low-stock alerts"
      preset="medication"
      createLabel="Add Medicine"
      searchPlaceholder="Search medicines…"
      loadData={getInventory}
      searchFilter={(r, q) => r.name.toLowerCase().includes(q) || r.category.toLowerCase().includes(q)}
      onDelete={(id) => removeClinicalRecord('inventory', id)}
      stats={<InventoryStats />}
      columns={[
        { header: 'Medicine', cell: (r) => <span className="font-medium">{r.name}</span> },
        { header: 'Category', cell: (r) => <span className="text-ivory-500">{r.category}</span> },
        { header: 'Stock', cell: (r) => <span>{r.stock} {r.unit}</span> },
        { header: 'Min Level', cell: (r) => <span className="text-ivory-500">{r.minStock}</span> },
        { header: 'Price', cell: (r) => <span>{formatCurrency(r.price)}</span> },
        {
          header: 'Status',
          cell: (r) => {
            const s = getStockStatus(r);
            return <span className={cn(statusStyle[s])}>{s}</span>;
          },
        },
      ]}
    />
  );
}
