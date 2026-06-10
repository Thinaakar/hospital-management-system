'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';
import { ClientOnly } from '@/components/ui/client-only';
import { ModuleCreateButton } from '@/components/ui/module-create-button';
import type { FormPresetId } from '@/lib/forms/modal-form-presets';
import { PageHeader } from './page-header';
import { SearchBar } from './search-bar';

export interface TableColumn<T> {
  header: string;
  cell: (row: T) => React.ReactNode;
  className?: string;
}

interface ModuleListPageProps<T extends { id: string }> {
  title: string;
  description: string;
  preset: FormPresetId;
  createLabel: string;
  searchPlaceholder: string;
  columns: TableColumn<T>[];
  loadData: () => T[];
  searchFilter: (row: T, query: string) => boolean;
  onDelete?: (id: string) => void;
  renderActions?: (row: T) => React.ReactNode;
  stats?: React.ReactNode;
  emptyMessage?: string;
}

export function ModuleListPage<T extends { id: string }>({
  title,
  description,
  preset,
  createLabel,
  searchPlaceholder,
  columns,
  loadData,
  searchFilter,
  onDelete,
  renderActions,
  stats,
  emptyMessage = 'No records yet. Create one to get started.',
}: ModuleListPageProps<T>) {
  const [rows, setRows] = useState<T[]>([]);
  const [search, setSearch] = useState('');
  const [mounted, setMounted] = useState(false);

  const refresh = useCallback(() => setRows(loadData()), [loadData]);

  useEffect(() => {
    refresh();
    setMounted(true);
  }, [refresh]);

  const filtered = useMemo(
    () => rows.filter((r) => searchFilter(r, search.toLowerCase())),
    [rows, search, searchFilter],
  );

  return (
    <div className="space-y-5">
      {title ? (
        <PageHeader
          title={title}
          description={description}
          action={
            <ModuleCreateButton preset={preset} onSaved={refresh}>
              <Plus size={16} /> {createLabel}
            </ModuleCreateButton>
          }
        />
      ) : (
        <div className="flex justify-end">
          <ModuleCreateButton preset={preset} onSaved={refresh}>
            <Plus size={16} /> {createLabel}
          </ModuleCreateButton>
        </div>
      )}

      {stats}

      <SearchBar value={search} onChange={setSearch} placeholder={searchPlaceholder} />

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
        <ClientOnly fallback={<div className="p-8 text-center text-sm text-ivory-400">Loading…</div>}>
          <div className="overflow-x-auto">
            <table className="table-premium">
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th key={col.header}>{col.header}</th>
                  ))}
                  {onDelete && <th className="w-16"> </th>}
                  {renderActions && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {mounted &&
                  filtered.map((row) => (
                    <tr key={row.id}>
                      {columns.map((col) => (
                        <td key={col.header} className={col.className}>
                          {col.cell(row)}
                        </td>
                      ))}
                      {renderActions && <td>{renderActions(row)}</td>}
                      {onDelete && (
                        <td>
                          <button
                            type="button"
                            suppressHydrationWarning
                            onClick={() => {
                              onDelete(row.id);
                              refresh();
                            }}
                            className="p-2 rounded-lg text-ivory-400 hover:text-error hover:bg-error-50 transition-colors"
                            aria-label="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                {mounted && filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={columns.length + (onDelete ? 1 : 0) + (renderActions ? 1 : 0)}
                      className="text-center py-10 text-sm text-ivory-400"
                    >
                      {emptyMessage}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </ClientOnly>
      </motion.div>
    </div>
  );
}
