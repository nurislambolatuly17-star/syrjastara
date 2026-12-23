import type { ImageContentPosition, ImageSource } from 'expo-image';

import type { IconName } from '@/components/ui/Icon';

export type ItemType = 'event' | 'job' | 'program' | 'grant';
export type TopicId = 'it' | 'center' | 'business' | 'volunteer';

export interface CatalogItem {
  id: string;
  type: ItemType;
  topic: TopicId;
  title: string;
  /** Короткое название для баннера. */
  shortTitle?: string;
  description: string;
  /** Выдуманная запись для показа: в интерфейсе всегда с пометкой «Пример». */
  example?: true;
  /** Даты — «ГГГГ-ММ-ДД». start и end есть только у мероприятий. */
  start?: string;
  end?: string;
  time?: string;
  /** Последний день приёма заявок. */
  deadline?: string;
  place: string;
  facts?: { icon: IconName; title: string; subtitle: string }[];
  /** Настоящий постер (результат require). */
  poster?: ImageSource | number;
  posterPosition?: ImageContentPosition;
  /** Код из QR на входе. */
  checkInCode?: string;
}

export interface Topic {
  id: TopicId;
  initials: string;
  name: string;
  tone: 'event' | 'program' | 'grant' | 'news';
}
