import type { MenuItem } from '@/types/menu';

// Реальный источник — src/services/, когда появится Supabase.
export const menuItems: MenuItem[] = [
  {
    id: 'events',
    icon: 'calendar',
    title: 'Мероприятия',
    subtitle: 'предстоящих',
    badgeKind: 'count',
    count: 18,
  },
  {
    id: 'jobs',
    icon: 'briefcase',
    title: 'Вакансии',
    subtitle: 'открытых',
    badgeKind: 'count',
    count: 42,
  },
  {
    id: 'programs',
    icon: 'star',
    title: 'Программы',
    subtitle: 'активных',
    badgeKind: 'count',
    count: 24,
  },
  {
    id: 'grants',
    icon: 'award',
    title: 'Гранты',
    subtitle: 'доступных',
    badgeKind: 'count',
    count: 9,
  },
  {
    id: 'chat',
    icon: 'message',
    title: 'Чат',
    subtitle: 'менторы на связи',
    badgeKind: 'status',
    statusLabel: 'online',
  },
  {
    id: 'map',
    icon: 'map',
    title: 'Карта',
    subtitle: 'центров рядом',
    badgeKind: 'count',
    count: 6,
  },
  {
    id: 'news',
    icon: 'news',
    title: 'Новости',
    subtitle: 'новый раздел',
    badgeKind: 'status',
    statusLabel: 'NEW',
  },
  {
    id: 'community',
    icon: 'users',
    title: 'Сообщество',
    subtitle: 'новый раздел',
    badgeKind: 'status',
    statusLabel: 'NEW',
  },
];
