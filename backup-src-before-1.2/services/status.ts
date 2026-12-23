import type { CatalogItem } from '@/types/catalog';

export type ItemStatus = 'ongoing' | 'upcoming' | 'finished' | 'open' | 'closed';

/** Статус всегда считается по дате телефона, в данных он не записан. */
export function getStatus(item: CatalogItem, today: string): ItemStatus {
  if (item.start && item.end) {
    if (today > item.end) return 'finished';
    return today < item.start ? 'upcoming' : 'ongoing';
  }
  return item.deadline && today > item.deadline ? 'closed' : 'open';
}

export function canApply(item: CatalogItem, today: string): boolean {
  const status = getStatus(item, today);
  if (status === 'finished' || status === 'closed') return false;
  return !item.deadline || today <= item.deadline;
}

const ORDER: Record<ItemStatus, number> = {
  ongoing: 0,
  upcoming: 1,
  open: 1,
  closed: 2,
  finished: 2,
};

/** Сначала актуальное, внутри группы порядок каталога сохраняется. */
export function byRelevance(today: string) {
  return (a: CatalogItem, b: CatalogItem) =>
    ORDER[getStatus(a, today)] - ORDER[getStatus(b, today)];
}

export function matchesQuery(item: CatalogItem, query: string): boolean {
  const needle = query.trim().toLowerCase();
  return (
    needle === '' ||
    [item.title, item.description, item.place].some((text) => text.toLowerCase().includes(needle))
  );
}
