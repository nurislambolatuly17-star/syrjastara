import { createContext, use, useMemo, useState, type ReactNode } from 'react';

import { notifications as initial } from '@/services/mock/notifications';
import type { Notification } from '@/types/notification';

interface NotificationsValue {
  items: Notification[];
  unreadCount: number;
  markRead: (id: string) => void;
  markAllRead: () => void;
}

const NotificationsContext = createContext<NotificationsValue | null>(null);

/** Общее состояние «прочитано» для экрана, шапки и бейджа на вкладке. */
export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState(initial);

  const value = useMemo<NotificationsValue>(
    () => ({
      items,
      unreadCount: items.filter((item) => !item.read).length,
      markRead: (id) =>
        setItems((prev) => prev.map((item) => (item.id === id ? { ...item, read: true } : item))),
      markAllRead: () => setItems((prev) => prev.map((item) => ({ ...item, read: true }))),
    }),
    [items],
  );

  return <NotificationsContext value={value}>{children}</NotificationsContext>;
}

export function useNotifications(): NotificationsValue {
  const value = use(NotificationsContext);
  if (!value) throw new Error('useNotifications: нет NotificationsProvider');
  return value;
}
