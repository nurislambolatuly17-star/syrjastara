import { useMemo, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import type { ListRenderItem } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Chip } from '@/components/ui/Chip';
import { Icon } from '@/components/ui/Icon';
import { NotificationCard } from '@/components/ui/NotificationCard';
import { useNotifications } from '@/hooks/useNotifications';
import { comingSoon } from '@/services/comingSoon';
import type { Notification } from '@/types/notification';

type NotificationFilter = 'all' | 'unread' | 'program' | 'event';

const FILTERS: { value: NotificationFilter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'unread', label: 'Непрочитанные' },
  { value: 'program', label: 'Заявки' },
  { value: 'event', label: 'Мероприятия' },
];

// Строка списка: либо заголовок секции («Сегодня»/«Ранее»), либо уведомление.
// Смешаны в одном массиве — чтобы вести список одним FlatList.
type NotificationRow =
  | { kind: 'section'; id: string; label: string }
  | { kind: 'item'; id: string; notification: Notification };

const SECTION_LABELS: Record<Notification['period'], string> = {
  today: 'Сегодня',
  earlier: 'Ранее',
};

function buildRows(items: Notification[]): NotificationRow[] {
  const rows: NotificationRow[] = [];
  (['today', 'earlier'] as const).forEach((period) => {
    const group = items.filter((item) => item.period === period);
    if (group.length === 0) return;
    rows.push({ kind: 'section', id: `section-${period}`, label: SECTION_LABELS[period] });
    group.forEach((item) => rows.push({ kind: 'item', id: item.id, notification: item }));
  });
  return rows;
}

const keyByRowId = (row: NotificationRow) => row.id;

function EmptyState() {
  return (
    <View className="mx-4 mt-6 items-center rounded-lg border border-border bg-surface px-6 py-10">
      <Icon name="bell-off" size={28} className="text-subtle" />
      <Text className="mt-3 text-center font-bold text-headline text-ink">Нет уведомлений</Text>
      <Text className="mt-1 text-center font-sans text-callout text-muted">
        Здесь появятся новые уведомления, когда что-то произойдёт
      </Text>
    </View>
  );
}

export default function NotificationsScreen() {
  const { items, unreadCount, markRead, markAllRead } = useNotifications();
  const [filter, setFilter] = useState<NotificationFilter>('all');

  const rows = useMemo(
    () =>
      buildRows(
        items.filter((item) => {
          if (filter === 'all') return true;
          if (filter === 'unread') return !item.read;
          return item.category === filter;
        }),
      ),
    [items, filter],
  );

  const renderRow: ListRenderItem<NotificationRow> = ({ item, index }) => {
    if (item.kind === 'item') {
      return <NotificationCard notification={item.notification} onPress={markRead} />;
    }
    return (
      <View className="min-h-[44px] flex-row items-center justify-between border-b border-border px-5 pt-1">
        <Text className="font-semibold text-caption text-muted">{item.label}</Text>
        {index === 0 && unreadCount > 0 && (
          <Pressable
            onPress={markAllRead}
            hitSlop={10}
            accessibilityRole="button"
            className="flex-row items-center gap-1 active:opacity-60"
          >
            <Icon name="check-all" size={16} strokeWidth={2} className="text-brand" />
            <Text className="font-semibold text-caption text-brand">Прочитать все</Text>
          </Pressable>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-surface">
      <View className="border-b border-border pb-3">
        <View className="h-[52px] flex-row items-center gap-[10px] px-4">
          <Text className="shrink font-bold text-title-1 text-ink">Уведомления</Text>
          {unreadCount > 0 && (
            <View className="h-6 min-w-[24px] items-center justify-center rounded-pill bg-danger px-2">
              <Text className="font-bold text-caption text-on-danger">{unreadCount}</Text>
            </View>
          )}
          <Pressable
            onPress={() => comingSoon('Настройки уведомлений')}
            accessibilityRole="button"
            accessibilityLabel="Настройки уведомлений"
            className="ml-auto h-11 w-11 items-center justify-center"
          >
            <Icon name="settings" size={24} className="text-ink" />
          </Pressable>
        </View>
        <FlatList
          horizontal
          data={FILTERS}
          extraData={`${filter}-${unreadCount}`}
          keyExtractor={(item) => item.value}
          renderItem={({ item }) => (
            <Chip
              label={item.label}
              active={item.value === filter}
              count={item.value === 'unread' ? unreadCount : undefined}
              onPress={() => setFilter(item.value)}
            />
          )}
          showsHorizontalScrollIndicator={false}
          className="grow-0"
          contentContainerClassName="gap-2 px-4 pt-1"
        />
      </View>
      <FlatList<NotificationRow>
        data={rows}
        extraData={unreadCount}
        keyExtractor={keyByRowId}
        renderItem={renderRow}
        ListEmptyComponent={EmptyState}
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-bg"
        contentContainerClassName="pb-4"
      />
    </SafeAreaView>
  );
}
