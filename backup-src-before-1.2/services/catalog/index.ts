import { events } from '@/services/catalog/events';
import { opportunities } from '@/services/catalog/opportunities';
import type { CatalogItem, Topic } from '@/types/catalog';

export const catalog: CatalogItem[] = [...events, ...opportunities];

export const topics: Topic[] = [
  { id: 'it', initials: 'IT', name: 'IT и технологии', tone: 'event' },
  { id: 'center', initials: 'ЖО', name: 'Жастар Орталығы', tone: 'program' },
  { id: 'business', initials: 'БЗ', name: 'Свой бизнес', tone: 'grant' },
  { id: 'volunteer', initials: 'ВЛ', name: 'Волонтёрство', tone: 'news' },
];

export function getItem(id: string | undefined): CatalogItem | undefined {
  return catalog.find((item) => item.id === id);
}

/** Мероприятие, на котором показывается отметка по QR (код — в demo-qr.png). */
export const DEMO_EVENT_ID = 'winter-marathon';
