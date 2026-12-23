import type { IconName } from '@/components/ui/Icon';
import type { Category } from '@/constants/theme';

export interface Notification {
  id: string;
  icon: IconName;
  category: Category;
  title: string;
  body: string;
  timeAgo: string;
  read: boolean;
  /**
   * Упрощение для мока: реальный бэкенд отдаёт дату создания, а группу
   * «Сегодня»/«Ранее» экран считал бы по ней сам. Здесь — уже готовая
   * группа, без даты и без вычислений на клиенте.
   */
  period: 'today' | 'earlier';
}
