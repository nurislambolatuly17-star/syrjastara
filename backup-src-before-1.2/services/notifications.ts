import type { Strings } from '@/i18n';
import { DEMO_EVENT_ID, getItem } from '@/services/catalog';
import { POINTS_PER_CHECK_IN } from '@/services/levels';
import type { Notification } from '@/types/notification';
import type { Account, UserData } from '@/types/user';

/** Уведомления собираются из реальных действий пользователя, новые — сверху. */
export function buildNotifications(account: Account, data: UserData, t: Strings): Notification[] {
  const list: Omit<Notification, 'read'>[] = [
    {
      id: 'welcome',
      icon: 'megaphone',
      category: 'news',
      title: t.notifications.welcomeTitle,
      body: t.notifications.welcomeBody,
      at: account.createdAt,
    },
    {
      id: 'review-decentrathon',
      icon: 'star',
      category: 'event',
      title: t.notifications.reviewTitle,
      body: t.notifications.reviewBody('Decentrathon 6.0'),
      at: account.createdAt,
      itemId: 'decentrathon',
    },
  ];
  const demo = getItem(DEMO_EVENT_ID);
  if (demo) {
    list.push({
      id: 'demo-event',
      icon: 'calendar',
      category: 'event',
      title: t.notifications.eventTitle,
      body: t.notifications.eventBody(demo.title),
      at: account.createdAt,
      itemId: demo.id,
    });
  }
  data.applications.forEach(({ itemId, at }) => {
    const item = getItem(itemId);
    if (!item) return;
    list.push({
      id: `application-${itemId}-${at}`,
      icon: 'send',
      category: item.type,
      title: t.notifications.applicationTitle,
      body: t.notifications.applicationBody(item.title),
      at,
      itemId,
    });
  });
  data.checkIns.forEach(({ itemId, at }) => {
    const item = getItem(itemId);
    if (!item) return;
    list.push({
      id: `check-in-${itemId}`,
      icon: 'circle-check',
      category: 'program',
      title: t.notifications.checkInTitle(POINTS_PER_CHECK_IN),
      body: t.notifications.checkInBody(item.title),
      at,
      itemId,
    });
  });
  const read = new Set(data.readNotifications);
  return list
    .map((item) => ({ ...item, read: read.has(item.id) }))
    .sort((a, b) => b.at.localeCompare(a.at));
}
