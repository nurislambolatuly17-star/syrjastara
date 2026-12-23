import type { Strings } from '@/i18n';
import type { CatalogItem } from '@/types/catalog';

/** Дата по часам телефона в виде «ГГГГ-ММ-ДД»: такие строки можно сравнивать. */
export function toDayKey(date: Date): string {
  const pad = (value: number) => value.toString().padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function parseDay(key: string): { year: number; month: number; day: number } {
  const [year, month, day] = key.split('-').map(Number);
  return { year, month: month - 1, day };
}

/** «24 декабря 2026» */
export function formatDay(key: string, t: Strings): string {
  const { year, month, day } = parseDay(key);
  return `${day} ${t.months[month]} ${year}`;
}

/** «30–31 октября 2026», «21 декабря 2026 – 31 января 2027» */
export function formatRange(start: string, end: string, t: Strings): string {
  if (start === end) return formatDay(start, t);
  const from = parseDay(start);
  const to = parseDay(end);
  if (from.year === to.year && from.month === to.month) {
    return `${from.day}–${formatDay(end, t)}`;
  }
  const fromYear = from.year === to.year ? '' : ` ${from.year}`;
  return `${from.day} ${t.months[from.month]}${fromYear} – ${formatDay(end, t)}`;
}

/** Главная дата публикации: когда проходит или до какого дня приём. */
export function formatItemDate(item: CatalogItem, t: Strings): string | undefined {
  if (item.start && item.end) return formatRange(item.start, item.end, t);
  if (item.deadline) return t.item.until(formatDay(item.deadline, t));
  return undefined;
}

/** «24 декабря · 10:42» */
export function formatMoment(iso: string, t: Strings): string {
  const date = new Date(iso);
  const time = `${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
  return `${date.getDate()} ${t.months[date.getMonth()]} · ${time}`;
}

export function formatAgo(iso: string, now: Date, t: Strings): string {
  const minutes = Math.floor((now.getTime() - new Date(iso).getTime()) / 60_000);
  if (minutes < 1) return t.time.now;
  if (minutes < 60) return t.time.minutes(minutes);
  if (toDayKey(new Date(iso)) === toDayKey(now)) return t.time.hours(Math.floor(minutes / 60));
  return formatMoment(iso, t);
}
