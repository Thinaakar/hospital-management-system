'use client';

import { getSuppliers, removeClinicalRecord } from '@/lib/data/hms-records';
import type { SupplierRecord } from '@/lib/types';
import { ModuleListPage } from '@/components/hms/module-list-page';

export default function PharmacySuppliersPage() {
  return (
    <ModuleListPage<SupplierRecord>
      title="Suppliers"
      description="Manage pharmacy supplier contacts"
      preset="supplier"
      createLabel="Add Supplier"
      searchPlaceholder="Search suppliers…"
      loadData={getSuppliers}
      searchFilter={(r, q) =>
        r.name.toLowerCase().includes(q) || r.contact.toLowerCase().includes(q)
      }
      onDelete={(id) => removeClinicalRecord('suppliers', id)}
      columns={[
        { header: 'Supplier', cell: (r) => <span className="font-medium">{r.name}</span> },
        { header: 'Contact', cell: (r) => <span className="text-ivory-500">{r.contact}</span> },
        { header: 'Phone', cell: (r) => <span className="text-ivory-500">{r.phone}</span> },
        { header: 'Email', cell: (r) => <span className="text-ivory-500">{r.email ?? '—'}</span> },
      ]}
    />
  );
}
