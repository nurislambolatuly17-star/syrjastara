import type { IconName } from '@/components/ui/Icon';
import type { Category } from '@/constants/theme';

export interface Notification {
  id: string;
  icon: IconName;
  category: Category;
  title: string;
  body: string;
  /** Время события, ISO. */
  at: string;
  read: boolean;
  /** Публикация, которую открывает нажатие. */
  itemId?: string;
}
