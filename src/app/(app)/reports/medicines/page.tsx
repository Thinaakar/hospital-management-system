'use client';

import { useEffect, useState } from 'react';
import { getInventory, getLowStockItems, getStockStatus } from '@/lib/data/hms-records';
import { PageHeader } from '@/components/hms/page-header';
import { ClientOnly } from '@/components/ui/client-only';
import { cn, formatCurrency } from '@/lib/utils';

export default function MedicineReportsPage() {
  const [items, setItems] = useState<ReturnType<typeof getInventory>>([]);

  useEffect(() => {
    setItems(getInventory());
  }, []);

  const lowStock = getLowStockItems();

  return (
    <div className="space-y-6">
      <PageHeader title="Medicine Reports" description="Inventory value and stock alerts" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5">
          <p className="text-2xl font-display font-bold text-brand-700">{items.length}</p>
          <p className="text-xs text-ivory-500">Medicines tracked</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-2xl font-display font-bold text-warning">{lowStock.length}</p>
          <p className="text-xs text-ivory-500">Stock alerts</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-2xl font-display font-bold text-primary">
            {formatCurrency(items.reduce((s, i) => s + i.stock * i.price, 0))}
          </p>
          <p className="text-xs text-ivory-500">Inventory value</p>
        </div>
      </div>

      <ClientOnly fallback={<div className="glass-card h-48 animate-pulse" />}>
        <div className="glass-card overflow-hidden">
          <table className="table-premium">
            <thead>
              <tr>
                <th>Medicine</th>
                <th>Stock</th>
                <th>Value</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => {
                const status = getStockStatus(item);
                return (
                  <tr key={item.id}>
                    <td className="font-medium">{item.name}</td>
                    <td>{item.stock} {item.unit}</td>
                    <td>{formatCurrency(item.stock * item.price)}</td>
                    <td>
                      <span
                        className={cn(
                          status === 'In Stock' ? 'badge-success' : status === 'Low Stock' ? 'badge-warning' : 'badge-error',
                        )}
                      >
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </ClientOnly>
    </div>
  );
}
