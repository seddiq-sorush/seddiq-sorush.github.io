const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2024-07" -> "Jul 2024", "2016" -> "2016", null -> "Present". */
export function formatYearMonth(value: string | null): string {
  if (!value) return 'Present';
  const [y, m] = value.split('-');
  return m ? `${MONTHS[Number(m) - 1]} ${y}` : y;
}

/** "2024-07" -> "2024.07" for the mono ledger column. */
export function ledgerDate(value: string | null): string {
  if (!value) return 'now';
  return value.replace('-', '.');
}

export function formatRange(start: string, end: string | null): string {
  const a = formatYearMonth(start);
  const b = formatYearMonth(end);
  return a === b ? a : `${a} – ${b}`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}

export function readingMinutes(text = ''): number {
  const words = text.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}
