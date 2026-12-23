import { Pressable, ScrollView, Share, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { CoverArt } from '@/components/events/EventCover';
import { TopBar, useGoBack } from '@/components/navigation/TopBar';
import { ReviewSheet } from '@/components/sheets/ReviewSheet';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { FavoriteButton } from '@/components/ui/FavoriteButton';
import { Icon, type IconName } from '@/components/ui/Icon';
import { ListGroup, ListRow } from '@/components/ui/ListRow';
import { useOverlay } from '@/components/ui/Overlay';
import { ExampleTag, StatusTag } from '@/components/ui/Tag';
import { useAppData } from '@/hooks/useAppData';
import { useApply } from '@/hooks/useApply';
import { useScreenFocused } from '@/hooks/useScreenFocused';
import { useToday } from '@/hooks/useToday';
import { useT } from '@/i18n';
import { getItem } from '@/services/catalog';
import { formatDay, formatItemDate } from '@/services/dates';
import { canApply, getStatus } from '@/services/status';
import type { CatalogItem } from '@/types/catalog';

function NightButton({
  icon,
  label,
  onPress,
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      className="h-11 w-11 items-center justify-center active:opacity-60"
    >
      <View className="absolute inset-0 rounded-pill bg-on-night opacity-15" />
      <Icon name={icon} size={22} className="text-on-night" />
    </Pressable>
  );
}

/** Кнопки закреплены над обложкой: постер они не закрывают. */
function HeroBar({ item }: { item: CatalogItem }) {
  const t = useT();
  const insets = useSafeAreaInsets();
  const goBack = useGoBack();
  const { toast } = useOverlay();
  const share = () => {
    const message = [item.title, formatItemDate(item, t), item.place].filter(Boolean).join('\n');
    Share.share({ message }).catch(() => toast(t.common.shareFailed, 'error'));
  };
  return (
    <View
      className="flex-row justify-between bg-night px-3 pb-1"
      style={{ paddingTop: insets.top + 4 }}
    >
      <NightButton icon="chevron-left" label={t.common.back} onPress={goBack} />
      <View className="flex-row gap-2">
        <FavoriteButton itemId={item.id} night />
        <NightButton icon="share" label={t.common.share} onPress={share} />
      </View>
    </View>
  );
}

function Hero({ item }: { item: CatalogItem }) {
  const t = useT();
  if (item.poster === undefined) {
    return (
      <View className="h-[200px] bg-night">
        <CoverArt topic={item.topic} />
      </View>
    );
  }
  // Постер целиком, без обрезки.
  return (
    <View className="h-[350px] bg-night pb-9 pt-1">
      <Image
        source={item.poster}
        style={{ flex: 1 }}
        contentFit="contain"
        accessibilityLabel={t.home.poster(item.title)}
      />
    </View>
  );
}

function Facts({ item }: { item: CatalogItem }) {
  const t = useT();
  const today = useToday();
  const deadline = item.deadline
    ? canApply(item, today)
      ? t.item.registrationUntil(formatDay(item.deadline, t))
      : t.item.registrationClosed
    : getStatus(item, today) === 'finished'
      ? t.item.registrationClosed
      : undefined;
  const isEvent = item.type === 'event';
  const schedule = [item.time, isEvent ? deadline : undefined].filter(Boolean).join(' · ');
  const rows = [
    <ListRow
      key="date"
      icon="calendar"
      title={formatItemDate(item, t) ?? ''}
      subtitle={schedule === '' ? undefined : schedule}
    />,
    <ListRow key="place" icon="map-pin" title={item.place} subtitle={t.item.place} />,
    ...(item.facts ?? []).map((fact) => (
      <ListRow key={fact.title} icon={fact.icon} title={fact.title} subtitle={fact.subtitle} />
    )),
  ];
  return <ListGroup>{rows}</ListGroup>;
}

function MyReview({ item }: { item: CatalogItem }) {
  const t = useT();
  const { data } = useAppData();
  const review = data.reviews.find((entry) => entry.itemId === item.id);
  if (!review) return null;
  return (
    <View className="gap-2 rounded-lg border border-border p-4">
      <View className="flex-row items-center justify-between">
        <Text className="font-bold text-body text-ink">{t.item.yourReview}</Text>
        <View
          accessible
          accessibilityLabel={t.review.star(review.rating)}
          className="flex-row gap-[2px]"
        >
          {[1, 2, 3, 4, 5].map((value) => (
            <Icon
              key={value}
              name="star"
              size={16}
              filled={value <= review.rating}
              className={value <= review.rating ? 'text-job' : 'text-subtle'}
            />
          ))}
        </View>
      </View>
      {review.text !== '' && (
        <Text className="font-sans text-body text-muted">{review.text}</Text>
      )}
    </View>
  );
}

/** Нижняя панель: одно главное действие по статусу публикации. */
function ActionBar({ item }: { item: CatalogItem }) {
  const t = useT();
  const router = useRouter();
  const today = useToday();
  const insets = useSafeAreaInsets();
  const submit = useApply();
  const { openSheet } = useOverlay();
  const { data } = useAppData();
  const has = (list: { itemId: string }[]) => list.some((entry) => entry.itemId === item.id);
  const finished = getStatus(item, today) === 'finished';
  const applied = has(data.applications);
  const reviewable = item.type === 'event' && (finished || has(data.checkIns));

  return (
    <View
      className="flex-row gap-[10px] border-t border-border bg-surface px-4 pt-3"
      style={{ paddingBottom: Math.max(insets.bottom, 12) }}
    >
      {reviewable && (
        <Button
          variant={finished ? 'primary' : 'secondary'}
          icon="star"
          label={has(data.reviews) ? t.item.yourReview : t.item.review}
          className="flex-1"
          onPress={() => openSheet(<ReviewSheet item={item} />)}
        />
      )}
      {applied ? (
        <Button
          variant="done"
          icon="check"
          label={t.item.applied}
          className="flex-1"
          onPress={() => router.push('/applications')}
        />
      ) : canApply(item, today) ? (
        <Button
          variant="primary"
          label={t.item.apply[item.type]}
          className="flex-1"
          onPress={() => submit(item)}
        />
      ) : (
        !reviewable && (
          <Button disabled label={t.item.closed} className="flex-1" />
        )
      )}
    </View>
  );
}

export default function ItemScreen() {
  const t = useT();
  const today = useToday();
  const focused = useScreenFocused();
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = getItem(id);

  if (!item) {
    return (
      <SafeAreaView className="flex-1 bg-bg">
        <TopBar title="" />
        <EmptyState icon="search" title={t.item.notFoundTitle} body={t.item.notFoundBody} />
      </SafeAreaView>
    );
  }

  return (
    <View className="flex-1 bg-surface">
      {focused && <StatusBar style="light" />}
      <HeroBar item={item} />
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        <Hero item={item} />
        <View className="-mt-6 gap-4 rounded-t-[24px] bg-surface px-4 pb-6 pt-[22px]">
          <View className="flex-row flex-wrap gap-2">
            <Badge category={item.type} />
            <StatusTag status={getStatus(item, today)} />
            {item.example && <ExampleTag />}
          </View>
          <Text
            accessibilityRole="header"
            className="font-bold text-[23px] leading-[30px] text-ink"
          >
            {item.title}
          </Text>
          <Facts item={item} />
          <View className="gap-2">
            <Text className="font-bold text-headline text-ink">{t.item.about[item.type]}</Text>
            <Text className="font-sans text-body text-muted">{item.description}</Text>
            {item.example && (
              <Text className="font-medium text-caption text-job-ink">{t.item.exampleNote}</Text>
            )}
          </View>
          <MyReview item={item} />
        </View>
      </ScrollView>
      <ActionBar item={item} />
    </View>
  );
}
