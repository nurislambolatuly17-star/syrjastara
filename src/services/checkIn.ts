import { catalog } from '@/services/catalog';
import { getStatus } from '@/services/status';
import type { CatalogItem } from '@/types/catalog';
import type { UserData } from '@/types/user';

export type CheckInResult =
  | { status: 'ok' | 'repeat' | 'early' | 'finished'; item: CatalogItem }
  | { status: 'unknown' };

/** Решает, засчитывать ли код. Сама запись — в useAppData. */
export function resolveCheckIn(raw: string, data: UserData, today: string): CheckInResult {
  const code = raw.trim().toUpperCase().replace(/\s+/g, '');
  const item = catalog.find((entry) => entry.checkInCode === code);
  if (!item) return { status: 'unknown' };
  if (data.checkIns.some((entry) => entry.itemId === item.id)) return { status: 'repeat', item };
  const status = getStatus(item, today);
  if (status === 'upcoming') return { status: 'early', item };
  if (status === 'finished') return { status: 'finished', item };
  return { status: 'ok', item };
}
