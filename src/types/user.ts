import type { TopicId } from '@/types/catalog';

export interface Account {
  id: string;
  /** ID участника, он же содержимое личного QR-кода. */
  participantId: string;
  name: string;
  email: string;
  createdAt: string;
  basePoints: number;
  isDemo: boolean;
}

export interface Application {
  itemId: string;
  at: string;
}

export interface CheckIn {
  itemId: string;
  at: string;
}

export interface Review {
  itemId: string;
  rating: number;
  text: string;
  at: string;
}

/** Всё, что пользователь сделал в приложении. Хранится в AsyncStorage. */
export interface UserData {
  favorites: string[];
  applications: Application[];
  checkIns: CheckIn[];
  reviews: Review[];
  readNotifications: string[];
  topics: TopicId[];
}
