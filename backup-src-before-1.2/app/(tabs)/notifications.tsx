import { useMemo, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import type { ListRenderItem } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { Icon } from '@/components/ui/Icon';
import { NotificationCard } from '@/components/ui/NotificationCard';
import { useNotifications } from '@/hooks/useNotifications';
import { useToday } from '@/hooks/useToday';
import { useT, type Strings } from '@/i18n';
import { toDayKey } from '@/services/dates';
import type { Notification } from '@/types/notification';

type NotificationFilter = 'all' | 'unread' | 'application' | 'event';

const FILTERS: NotificationFilter[] = ['all', 'unread', 'application', 'event'];

// Строка списка: либо заголовок секции («Сегодня»/«Ранее»), либо уведомление.
// Смешаны в одном массиве — чтобы вести список одним FlatList.
type NotificationRow =
  | { kind: 'section'; id: string; label: string }
  | { kind: 'item'; id: string; notification: Notification };

function buildRows(items: Notification[], today: string, t: Strings): NotificationRow[] {
  const isToday = (item: Notification) => toDayKey(new Date(item.at)) === today;
  const groups = [
    { id: 'today', label: t.time.today, items: items.filter(isToday) },
    { id: 'earlier', label: t.time.earlier, items: items.filter((item) => !isToday(item)) },
  ];
  return groups
    .filter((group) => group.items.length > 0)
    .flatMap((group): NotificationRow[] => [
      { kind: 'section', id: `section-${group.id}`, label: group.label },
      ...group.items.map((item) => ({ kind: 'item' as const, id: item.id, notification: item })),
    ]);
}

const keyByRowId = (row: NotificationRow) => row.id;

export default function NotificationsScreen() {
  const t = useT();
  const today = useToday();
  const router = useRouter();
  const { items, unreadCount, markRead, markAllRead } = useNotifications();
  const [filter, setFilter] = useState<NotificationFilter>('all');

  const rows = useMemo(
    () =>
      buildRows(
        items.filter((item) => {
          if (filter === 'all') return true;
          if (filter === 'unread') return !item.read;
          if (filter === 'application') return item.id.startsWith('application-');
          return item.category === 'event';
        }),
        today,
        t,
      ),
    [items, filter, today, t],
  );

  const renderRow: ListRenderItem<NotificationRow> = ({ item, index }) => {
    if (item.kind === 'item') {
      const { id, itemId } = item.notification;
      return (
        <NotificationCard
          notification={item.notification}
          onPress={() => {
            markRead(id);
            if (itemId) router.push({ pathname: '/item/[id]', params: { id: itemId } });
          }}
        />
      );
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
            <Text className="font-semibold text-caption text-brand">{t.notifications.readAll}</Text>
          </Pressable>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-surface">
      <View className="border-b border-border pb-3">
        <View className="h-[52px] flex-row items-center gap-[10px] px-4">
          <Text className="shrink font-bold text-title-1 text-ink">{t.notifications.title}</Text>
          {unreadCount > 0 && (
            <View className="h-6 min-w-[24px] items-center justify-center rounded-pill bg-danger px-2">
              <Text className="font-bold text-caption text-on-danger">{unreadCount}</Text>
            </View>
          )}
        </View>
        <FlatList
          horizontal
          data={FILTERS}
          extraData={`${filter}-${unreadCount}`}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <Chip
              label={t.notifications.filters[item]}
              active={item === filter}
              count={item === 'unread' ? unreadCount : undefined}
              onPress={() => setFilter(item)}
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
        ListEmptyComponent={
          <View className="pt-6">
            <EmptyState
              icon="bell-off"
              title={t.notifications.emptyTitle}
              body={t.notifications.emptyBody}
            />
          </View>
        }
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-bg"
        contentContainerClassName="pb-4"
      />
    </SafeAreaView>
  );
}
