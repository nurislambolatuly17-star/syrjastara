import type { IconName } from '@/components/ui/Icon';

interface MenuItemBase {
  id: string;
  icon: IconName;
  title: string;
  subtitle: string;
}

/** Карточка с числовым бейджем (18, 42, 24…). */
export interface MenuItemCount extends MenuItemBase {
  badgeKind: 'count';
  count: number;
}

/** Карточка со статус-бейджем (например «online» у Чата). */
export interface MenuItemStatus extends MenuItemBase {
  badgeKind: 'status';
  statusLabel: string;
}

export type MenuItem = MenuItemCount | MenuItemStatus;
