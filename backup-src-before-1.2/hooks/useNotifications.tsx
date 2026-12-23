import { useMemo } from 'react';

import { useAppData } from '@/hooks/useAppData';
import { useAccount } from '@/hooks/useAuth';
import { useT } from '@/i18n';
import { buildNotifications } from '@/services/notifications';
import type { Notification } from '@/types/notification';

interface NotificationsValue {
  items: Notification[];
  unreadCount: number;
  markRead: (id: string) => void;
  markAllRead: () => void;
}

/** Общий список для экрана, шапки и бейджа на вкладке. */
export function useNotifications(): NotificationsValue {
  const t = useT();
  const account = useAccount();
  const { data, markRead } = useAppData();
  const items = useMemo(() => buildNotifications(account, data, t), [account, data, t]);
  return {
    items,
    unreadCount: items.filter((item) => !item.read).length,
    markRead: (id) => markRead([id]),
    markAllRead: () => markRead(items.map((item) => item.id)),
  };
}
