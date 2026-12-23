import { useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import type { ListRenderItem } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BannerCarousel } from '@/components/home/BannerCarousel';
import { AppBar } from '@/components/navigation/AppBar';
import { TopicsSheet } from '@/components/sheets/TopicsSheet';
import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { FeedCard } from '@/components/ui/FeedCard';
import { useOverlay } from '@/components/ui/Overlay';
import { SearchField } from '@/components/ui/SearchField';
import { Segmented } from '@/components/ui/Segmented';
import { CATEGORY } from '@/constants/theme';
import { useAppData } from '@/hooks/useAppData';
import { useToday } from '@/hooks/useToday';
import { useT } from '@/i18n';
import { catalog, topics } from '@/services/catalog';
import { byRelevance, matchesQuery } from '@/services/status';
import type { CatalogItem, ItemType, Topic } from '@/types/catalog';

type Filter = 'all' | ItemType;
type FeedMode = 'feed' | 'subscriptions';

const FILTERS: Filter[] = ['all', 'event', 'job', 'program', 'grant'];

const renderFeedCard: ListRenderItem<CatalogItem> = ({ item }) => <FeedCard item={item} />;
const keyById = (item: { id: string }) => item.id;

const renderTopic: ListRenderItem<Topic> = ({ item }) => {
  const style = CATEGORY[item.tone];
  return (
    <View className="w-[76px] items-center gap-[6px]">
      <View className={`h-14 w-14 items-center justify-center rounded-pill ${style.tint}`}>
        <Text className={`font-bold text-title-2 ${style.ink}`}>{item.initials}</Text>
      </View>
      <Text numberOfLines={2} className="text-center font-semibold text-micro text-muted">
        {item.name}
      </Text>
    </View>
  );
};

interface ListHeaderProps {
  query: string;
  onQueryChange: (value: string) => void;
  filter: Filter;
  onFilterChange: (value: Filter) => void;
  mode: FeedMode;
  onModeChange: (value: FeedMode) => void;
}

function ListHeader({
  query,
  onQueryChange,
  filter,
  onFilterChange,
  mode,
  onModeChange,
}: ListHeaderProps) {
  const t = useT();
  const { data } = useAppData();
  const { openSheet } = useOverlay();
  const subscribed = topics.filter((topic) => data.topics.includes(topic.id));
  return (
    <View>
      <BannerCarousel />
      <View className="-mt-5 gap-3 rounded-t-[24px] bg-bg pb-3 pt-[18px]">
        <View className="px-4">
          <SearchField
            value={query}
            onChange={onQueryChange}
            placeholder={t.home.searchPlaceholder}
          />
        </View>

        <FlatList
          horizontal
          data={FILTERS}
          extraData={filter}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <Chip
              label={t.home.filters[item]}
              active={item === filter}
              onPress={() => onFilterChange(item)}
            />
          )}
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="gap-2 px-4"
        />

        <View className="px-4">
          <Segmented
            options={[
              { value: 'feed', label: t.home.feed },
              { value: 'subscriptions', label: t.home.subscriptions },
            ]}
            value={mode}
            onChange={onModeChange}
          />
        </View>

        {mode === 'subscriptions' && (
          <View className="gap-3 pt-1">
            <View className="flex-row items-center justify-between px-4">
              <Text className="font-bold text-headline text-ink">
                {t.home.subscribed(subscribed.length)}
              </Text>
              <Pressable
                onPress={() => openSheet(<TopicsSheet />)}
                hitSlop={12}
                accessibilityRole="button"
                className="active:opacity-60"
              >
                <Text className="font-semibold text-body text-brand">{t.home.manage}</Text>
              </Pressable>
            </View>
            {subscribed.length > 0 && (
              <FlatList
                horizontal
                data={subscribed}
                keyExtractor={keyById}
                renderItem={renderTopic}
                showsHorizontalScrollIndicator={false}
                contentContainerClassName="gap-[6px] px-4"
              />
            )}
          </View>
        )}
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const t = useT();
  const today = useToday();
  const { data } = useAppData();
  const { openSheet } = useOverlay();
  const listRef = useRef<FlatList<CatalogItem>>(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [mode, setMode] = useState<FeedMode>('feed');

  const items = useMemo(
    () =>
      catalog
        .filter(
          (item) =>
            (mode === 'feed' || data.topics.includes(item.topic)) &&
            (filter === 'all' || item.type === filter) &&
            matchesQuery(item, query),
        )
        .sort(byRelevance(today)),
    [query, filter, mode, data.topics, today],
  );

  const needsTopics = mode === 'subscriptions' && query.trim() === '';
  const empty = needsTopics ? (
    <EmptyState
      icon="bell"
      title={t.home.emptyTitle}
      body={t.home.noTopicsBody}
      action={{ label: t.home.manage, onPress: () => openSheet(<TopicsSheet />) }}
    />
  ) : (
    <EmptyState
      icon="search"
      title={t.home.emptyTitle}
      body={t.home.emptyBody}
      action={{
        label: t.common.reset,
        onPress: () => {
          setQuery('');
          setFilter('all');
          setMode('feed');
        },
      }}
    />
  );

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-surface">
      <AppBar
        onPressTitle={() => listRef.current?.scrollToOffset({ offset: 0, animated: true })}
      />
      <FlatList
        ref={listRef}
        data={items}
        keyExtractor={keyById}
        renderItem={renderFeedCard}
        // Элемент, а не компонент: иначе поиск терял бы фокус на каждой букве.
        ListHeaderComponent={
          <ListHeader
            query={query}
            onQueryChange={setQuery}
            filter={filter}
            onFilterChange={setFilter}
            mode={mode}
            onModeChange={setMode}
          />
        }
        ListEmptyComponent={empty}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        className="flex-1 bg-bg"
        contentContainerClassName="pb-3"
      />
    </SafeAreaView>
  );
}
