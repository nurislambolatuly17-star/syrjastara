import type { ProfileStats, ProfileUser, Quest, SettingsItem } from '@/types/profile';

// Реальный источник — src/services/, когда появится Supabase.
export const profileUser: ProfileUser = {
  initials: 'АН',
  name: 'Аян Нұрлан',
  status: 'Активист',
  city: 'Алматы',
};

export const profileStats: ProfileStats = {
  xp: 1240,
  level: 4,
  xpProgressPercent: 68,
  xpTarget: 1500,
  xpRemaining: 260,
  coins: 505,
};

export const quests: Quest[] = [
  {
    id: 'events',
    icon: 'calendar',
    category: 'event',
    title: 'Посети 3 мероприятия',
    statusLabel: 'Осталось 1 мероприятие',
    progressPercent: 66,
    rewardXp: 80,
    rewardCoins: 20,
    completed: false,
  },
  {
    id: 'resume',
    icon: 'file-text',
    category: 'program',
    title: 'Заполни резюме до конца',
    statusLabel: 'Готово на 80%',
    progressPercent: 80,
    rewardXp: 50,
    rewardCoins: 10,
    completed: false,
  },
  {
    id: 'invite',
    icon: 'check',
    category: 'program',
    title: 'Пригласи друга',
    statusLabel: 'Выполнено · награда получена',
    progressPercent: 100,
    rewardXp: 100,
    rewardCoins: 30,
    completed: true,
  },
];

export const accountItems: SettingsItem[] = [
  { id: 'my-profile', icon: 'user', label: 'Мой профиль' },
  { id: 'tickets', icon: 'credit-card', label: 'Мои билеты' },
  { id: 'orders', icon: 'shopping-bag', label: 'Мои заказы' },
  { id: 'qr-cards', icon: 'scan', label: 'Сохранённые QR-визитки' },
  { id: 'favorites', icon: 'heart', label: 'Избранное' },
  { id: 'credentials', icon: 'lock', label: 'Данные входа' },
];

export const systemItems: SettingsItem[] = [
  { id: 'settings', icon: 'settings', label: 'Настройки' },
  { id: 'language', icon: 'globe', label: 'Язык', value: 'Русский' },
  { id: 'support', icon: 'help', label: 'Поддержка' },
  { id: 'about', icon: 'info', label: 'О приложении' },
  { id: 'logout', icon: 'log-out', label: 'Выйти', danger: true },
];
