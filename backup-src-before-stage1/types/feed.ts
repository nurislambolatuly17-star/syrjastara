import type { ImageContentPosition, ImageSource } from 'expo-image';

import type { IconName } from '@/components/ui/Icon';

export type FeedItemType = 'event' | 'job' | 'grant' | 'program';

export interface FeedItemMeta {
  icon: IconName;
  label: string;
  /** Выделенная метаданная (например, «+50 баллов») — зелёная и жирная. */
  highlight?: boolean;
}

export interface FeedItem {
  id: string;
  type: FeedItemType;
  title: string;
  meta: FeedItemMeta[];
  /** Настоящий постер мероприятия (результат require). */
  poster?: ImageSource | number;
  posterPosition?: ImageContentPosition;
  /** Публикация организатора, на которого подписан пользователь. */
  subscribed?: boolean;
}

export interface BannerSlide {
  id: string;
  title: string;
  /** Надпись поверх постера. Без неё виден заголовок самого постера. */
  kicker?: string;
  poster: ImageSource | number;
  posterPosition: ImageContentPosition;
}

export interface Subscription {
  id: string;
  initials: string;
  name: string;
  tone: 'event' | 'program' | 'grant' | 'news';
}
