import type { Invoice, PaymentRecord, PharmacySale } from '@/lib/types';

const INVOICES_KEY = 'medixa-billing-invoices';
const PAYMENTS_KEY = 'medixa-billing-payments';
const SALES_KEY = 'medixa-pharmacy-sales';

function read<T>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function write<T>(key: string, items: T[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(items));
}

export function getStoredInvoices(): Invoice[] {
  return read<Invoice>(INVOICES_KEY);
}

export function addStoredInvoice(invoice: Invoice): Invoice {
  const items = getStoredInvoices();
  items.unshift(invoice);
  write(INVOICES_KEY, items);
  return invoice;
}

export function updateStoredInvoice(invoice: Invoice): void {
  const items = getStoredInvoices().map((i) => (i.id === invoice.id ? invoice : i));
  write(INVOICES_KEY, items);
}

export function getStoredPayments(): PaymentRecord[] {
  return read<PaymentRecord>(PAYMENTS_KEY);
}

export function addStoredPayment(payment: PaymentRecord): PaymentRecord {
  const items = getStoredPayments();
  items.unshift(payment);
  write(PAYMENTS_KEY, items);
  return payment;
}

export function getStoredPharmacySales(): PharmacySale[] {
  return read<PharmacySale>(SALES_KEY);
}

export function addStoredPharmacySale(sale: PharmacySale): PharmacySale {
  const items = getStoredPharmacySales();
  items.unshift(sale);
  write(SALES_KEY, items);
  return sale;
}
