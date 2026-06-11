export type ReportPeriod = 'daily' | 'weekly' | 'monthly';

export interface DateRange {
  start: string;
  end: string;
  label: string;
}

function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatLabel(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

/** Calendar week: Monday through Sunday containing `ref`. */
export function getReportPeriodRange(period: ReportPeriod, ref = new Date()): DateRange {
  if (period === 'daily') {
    const day = toISODate(ref);
    const label = formatLabel(ref);
    return { start: day, end: day, label };
  }

  if (period === 'weekly') {
    const startDate = new Date(ref);
    const day = startDate.getDay();
    const diffToMonday = day === 0 ? -6 : 1 - day;
    startDate.setDate(startDate.getDate() + diffToMonday);

    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + 6);

    return {
      start: toISODate(startDate),
      end: toISODate(endDate),
      label: `${formatLabel(startDate)} – ${formatLabel(endDate)}`,
    };
  }

  const startDate = new Date(ref.getFullYear(), ref.getMonth(), 1);
  const endDate = new Date(ref.getFullYear(), ref.getMonth() + 1, 0);

  return {
    start: toISODate(startDate),
    end: toISODate(endDate),
    label: new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(ref),
  };
}

export function isDateInRange(date: string, range: Pick<DateRange, 'start' | 'end'>): boolean {
  const normalized = date.slice(0, 10);
  return normalized >= range.start && normalized <= range.end;
}
