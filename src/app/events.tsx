import { useMemo, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import type { ListRenderItem } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EventCard } from '@/components/events/EventCard';
import { TopBar } from '@/components/navigation/TopBar';
import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { Icon } from '@/components/ui/Icon';
import { SearchField } from '@/components/ui/SearchField';
import { useAppData } from '@/hooks/useAppData';
import { useToday } from '@/hooks/useToday';
import { useT } from '@/i18n';
import { catalog } from '@/services/catalog';
import { byRelevance, getStatus, matchesQuery } from '@/services/status';
import type { CatalogItem } from '@/types/catalog';

type EventFilter = 'all' | 'ongoing' | 'upcoming' | 'finished' | 'favorite';

const FILTERS: EventFilter[] = ['all', 'ongoing', 'upcoming', 'finished', 'favorite'];
const events = catalog.filter((item) => item.type === 'event');
const renderEvent: ListRenderItem<CatalogItem> = ({ item }) => <EventCard item={item} />;
const keyById = (item: CatalogItem) => item.id;

export default function EventsScreen() {
  const t = useT();
  const today = useToday();
  const { data } = useAppData();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<EventFilter>('all');
  const [lateFirst, setLateFirst] = useState(false);

  const items = useMemo(
    () =>
      events
        .filter((item) => {
          if (!matchesQuery(item, query)) return false;
          if (filter === 'all') return true;
          if (filter === 'favorite') return data.favorites.includes(item.id);
          return getStatus(item, today) === filter;
        })
        .sort(
          lateFirst
            ? (a, b) => (b.start ?? '').localeCompare(a.start ?? '')
            : byRelevance(today),
        ),
    [query, filter, lateFirst, data.favorites, today],
  );

  return (
    <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-surface">
      <View className="gap-3 border-b border-border pb-3">
        <TopBar title={t.events.title} />
        <View className="px-4">
          <SearchField
            value={query}
            onChange={setQuery}
            placeholder={t.events.searchPlaceholder}
          />
        </View>
        <FlatList
          horizontal
          data={FILTERS}
          extraData={filter}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <Chip
              label={t.events.filters[item]}
              active={item === filter}
              onPress={() => setFilter(item)}
            />
          )}
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          className="grow-0"
          contentContainerClassName="gap-2 px-4"
        />
      </View>
      <FlatList
        data={items}
        keyExtractor={keyById}
        renderItem={renderEvent}
        ListHeaderComponent={
          <View className="h-11 flex-row items-center justify-between px-4">
            <Text className="font-semibold text-caption text-muted">
              {t.events.count(items.length)}
            </Text>
            <Pressable
              onPress={() => setLateFirst(!lateFirst)}
              hitSlop={10}
              accessibilityRole="button"
              className="flex-row items-center gap-1 active:opacity-60"
            >
              <Text className="font-semibold text-caption text-brand">
                {lateFirst ? t.events.sortLate : t.events.sortRelevant}
              </Text>
              <Icon name="sort" size={15} strokeWidth={2} className="text-brand" />
            </Pressable>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon={filter === 'favorite' ? 'heart' : 'search'}
            title={
              filter === 'favorite' && query === '' ? t.favorites.emptyTitle : t.home.emptyTitle
            }
            body={filter === 'favorite' && query === '' ? t.favorites.emptyBody : t.home.emptyBody}
            action={{
              label: t.common.reset,
              onPress: () => {
                setQuery('');
                setFilter('all');
              },
            }}
          />
        }
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        className="flex-1 bg-bg"
        contentContainerClassName="pb-3"
      />
    </SafeAreaView>
  );
}
