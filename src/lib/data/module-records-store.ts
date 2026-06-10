const STORAGE_KEY = 'medixa-module-records';

export interface ModuleRecord {
  id: string;
  module: string;
  values: Record<string, string>;
  createdAt: string;
}

type RecordsStore = { records: ModuleRecord[] };

function readStore(): RecordsStore {
  if (typeof window === 'undefined') return { records: [] };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as RecordsStore) : { records: [] };
  } catch {
    return { records: [] };
  }
}

function writeStore(store: RecordsStore) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function saveModuleRecord(module: string, values: Record<string, string>): ModuleRecord {
  const store = readStore();
  const record: ModuleRecord = {
    id: `REC${Date.now()}`,
    module,
    values,
    createdAt: new Date().toISOString(),
  };
  store.records.push(record);
  writeStore(store);
  return record;
}

export function getModuleRecords(module: string): ModuleRecord[] {
  return readStore().records.filter((r) => r.module === module);
}

export function getAllModuleRecords(): ModuleRecord[] {
  return readStore().records;
}
