import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { ItemCover } from '@/components/events/EventCover';
import { Badge } from '@/components/ui/Badge';
import { FavoriteButton } from '@/components/ui/FavoriteButton';
import { Icon } from '@/components/ui/Icon';
import { ExampleTag, StatusTag } from '@/components/ui/Tag';
import { CATEGORY } from '@/constants/theme';
import { useToday } from '@/hooks/useToday';
import { useT } from '@/i18n';
import { formatItemDate } from '@/services/dates';
import { getStatus } from '@/services/status';
import type { CatalogItem } from '@/types/catalog';

export function FeedCard({ item }: { item: CatalogItem }) {
  const t = useT();
  const router = useRouter();
  const today = useToday();
  const style = CATEGORY[item.type];
  const date = formatItemDate(item, t);
  const open = () => router.push({ pathname: '/item/[id]', params: { id: item.id } });

  return (
    <View className="mx-4 mb-3 overflow-hidden rounded-lg border border-border bg-surface">
      <View className={`h-[5px] ${style.strip}`} />
      <Pressable
        onPress={open}
        accessibilityRole="button"
        accessibilityLabel={item.title}
        className="active:opacity-80"
      >
        {item.poster !== undefined && <ItemCover item={item} />}
        <View className="gap-3 px-[18px] pb-[14px] pt-[17px]">
          <View className="flex-row flex-wrap gap-2">
            <Badge category={item.type} />
            {item.type === 'event' && <StatusTag status={getStatus(item, today)} />}
            {item.example && <ExampleTag />}
          </View>
          <Text numberOfLines={3} className="font-bold text-headline text-ink">
            {item.title}
          </Text>
          <View className="gap-2">
            {date !== undefined && (
              <View className="flex-row items-center gap-2">
                <Icon name="calendar" size={18} className="text-muted" />
                <Text className="shrink font-medium text-callout text-muted">{date}</Text>
              </View>
            )}
            <View className="flex-row items-center gap-2">
              <Icon name="map-pin" size={18} className="text-muted" />
              <Text className="shrink font-medium text-callout text-muted">{item.place}</Text>
            </View>
          </View>
        </View>
      </Pressable>
      <View className="flex-row items-center justify-between border-t border-border pl-2 pr-[18px]">
        <FavoriteButton itemId={item.id} />
        <Pressable
          onPress={open}
          accessibilityRole="button"
          accessibilityLabel={`${t.common.details}: ${item.title}`}
          className="h-12 flex-row items-center gap-[6px] pl-6 active:opacity-60"
        >
          <Text className={`font-semibold text-body ${style.ink}`}>{t.common.details}</Text>
          <Icon name="arrow-right" size={18} strokeWidth={2} className={style.ink} />
        </Pressable>
      </View>
    </View>
  );
}
