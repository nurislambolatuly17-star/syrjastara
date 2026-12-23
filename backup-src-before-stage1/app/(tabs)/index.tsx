import { useMemo, useRef, useState } from 'react';
import { FlatList, Text, TextInput, View } from 'react-native';
import type { ListRenderItem } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BannerCarousel } from '@/components/home/BannerCarousel';
import { AppBar } from '@/components/navigation/AppBar';
import { Chip } from '@/components/ui/Chip';
import { FeedCard } from '@/components/ui/FeedCard';
import { Icon } from '@/components/ui/Icon';
import { Segmented } from '@/components/ui/Segmented';
import { CATEGORY } from '@/constants/theme';
import { feedItems, subscriptions } from '@/services/mock/feed';
import type { FeedItem, FeedItemType, Subscription } from '@/types/feed';

type Filter = 'all' | FeedItemType;
type FeedMode = 'feed' | 'subscriptions';

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'event', label: 'Мероприятия' },
  { value: 'job', label: 'Вакансии' },
  { value: 'program', label: 'Программы' },
  { value: 'grant', label: 'Гранты' },
];

const MODES = [
  { value: 'feed', label: 'Лента' },
  { value: 'subscriptions', label: 'Мои подписки' },
] as const;

const renderFeedCard: ListRenderItem<FeedItem> = ({ item }) => <FeedCard item={item} />;
const keyById = (item: { id: string }) => item.id;

const renderSubscription: ListRenderItem<Subscription> = ({ item }) => {
  const style = CATEGORY[item.tone];
  return (
    <View className="w-[72px] items-center gap-[6px]">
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
  return (
    <View>
      <BannerCarousel />
      <View className="-mt-5 gap-3 rounded-t-[24px] bg-bg pb-3 pt-[18px]">
        <View className="mx-4 h-12 flex-row items-center gap-[10px] rounded-md bg-surface-2 px-[14px]">
          <Icon name="search" size={20} className="text-muted" />
          <TextInput
            value={query}
            onChangeText={onQueryChange}
            placeholder="Поиск мероприятий, вакансий…"
            placeholderClassName="text-muted"
            returnKeyType="search"
            autoCorrect={false}
            className="h-full flex-1 p-0 font-sans text-[15px] text-ink"
          />
        </View>

        <FlatList
          horizontal
          data={FILTERS}
          extraData={filter}
          keyExtractor={(item) => item.value}
          renderItem={({ item }) => (
            <Chip
              label={item.label}
              active={item.value === filter}
              onPress={() => onFilterChange(item.value)}
            />
          )}
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="gap-2 px-4"
        />

        <View className="px-4">
          <Segmented options={MODES} value={mode} onChange={onModeChange} />
        </View>

        {mode === 'subscriptions' && (
          <View className="gap-3 pt-1">
            <Text className="px-4 font-bold text-headline text-ink">
              Вы подписаны · {subscriptions.length}
            </Text>
            <FlatList
              horizontal
              data={subscriptions}
              keyExtractor={keyById}
              renderItem={renderSubscription}
              showsHorizontalScrollIndicator={false}
              contentContainerClassName="gap-[6px] px-4"
            />
          </View>
        )}
      </View>
    </View>
  );
}

function EmptyState() {
  return (
    <View className="mx-4 items-center rounded-lg border border-border bg-surface px-6 py-8">
      <Icon name="search" size={28} className="text-subtle" />
      <Text className="mt-3 text-center font-bold text-headline text-ink">Ничего не нашлось</Text>
      <Text className="mt-1 text-center font-sans text-callout text-muted">
        Измените запрос или выберите другую категорию
      </Text>
    </View>
  );
}

export default function HomeScreen() {
  const listRef = useRef<FlatList<FeedItem>>(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [mode, setMode] = useState<FeedMode>('feed');

  const items = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return feedItems.filter(
      (item) =>
        (mode === 'feed' || item.subscribed === true) &&
        (filter === 'all' || item.type === filter) &&
        (needle === '' ||
          [item.title, ...item.meta.map((meta) => meta.label)].some((text) =>
            text.toLowerCase().includes(needle),
          )),
    );
  }, [query, filter, mode]);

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
        ListEmptyComponent={EmptyState}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        className="flex-1 bg-bg"
        contentContainerClassName="pb-3"
      />
    </SafeAreaView>
  );
}
