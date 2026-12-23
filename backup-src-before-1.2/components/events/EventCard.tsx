import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { ItemCover } from '@/components/events/EventCover';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { FavoriteButton } from '@/components/ui/FavoriteButton';
import { Icon } from '@/components/ui/Icon';
import { ExampleTag, StatusTag } from '@/components/ui/Tag';
import { useAppData } from '@/hooks/useAppData';
import { useApply } from '@/hooks/useApply';
import { useToday } from '@/hooks/useToday';
import { useT } from '@/i18n';
import { formatItemDate, parseDay } from '@/services/dates';
import { canApply, getStatus } from '@/services/status';
import type { CatalogItem } from '@/types/catalog';

/** Карточка каталога мероприятий: обложка, дата, избранное и заявка. */
export function EventCard({ item }: { item: CatalogItem }) {
  const t = useT();
  const router = useRouter();
  const today = useToday();
  const submit = useApply();
  const { data } = useAppData();
  const applied = data.applications.some((entry) => entry.itemId === item.id);
  const start = item.start ? parseDay(item.start) : null;
  const open = () => router.push({ pathname: '/item/[id]', params: { id: item.id } });

  return (
    <View className="mx-4 mb-3 overflow-hidden rounded-lg border border-border bg-surface">
      <Pressable
        onPress={open}
        accessibilityRole="button"
        accessibilityLabel={item.title}
        className="active:opacity-80"
      >
        <ItemCover item={item} />
        <View className="gap-3 px-[18px] pt-[14px]">
          <View className="flex-row items-center gap-3">
            {start && (
              <View className="h-12 w-12 items-center justify-center rounded-sm bg-surface-2">
                <Text className="font-extrabold text-headline text-ink">{start.day}</Text>
                <Text className="font-semibold text-micro uppercase text-muted">
                  {t.monthsShort[start.month]}
                </Text>
              </View>
            )}
            <View className="flex-1 flex-row flex-wrap gap-2">
              <Badge category={item.type} />
              <StatusTag status={getStatus(item, today)} />
              {item.example && <ExampleTag />}
            </View>
          </View>
          <Text className="font-bold text-headline text-ink">{item.title}</Text>
          <View className="gap-2">
            <View className="flex-row items-center gap-2">
              <Icon name="calendar" size={18} className="text-muted" />
              <Text className="shrink font-medium text-callout text-muted">
                {formatItemDate(item, t)}
              </Text>
            </View>
            {item.time !== undefined && (
              <View className="flex-row items-center gap-2">
                <Icon name="clock" size={18} className="text-muted" />
                <Text className="font-medium text-callout text-muted">{item.time}</Text>
              </View>
            )}
            <View className="flex-row items-center gap-2">
              <Icon name="map-pin" size={18} className="text-muted" />
              <Text className="shrink font-medium text-callout text-muted">{item.place}</Text>
            </View>
          </View>
        </View>
      </Pressable>
      <View className="flex-row items-center justify-between pb-3 pl-2 pr-[18px] pt-[10px]">
        <FavoriteButton itemId={item.id} />
        {applied ? (
          <Button
            size="sm"
            variant="done"
            icon="check"
            label={t.item.applied}
            onPress={() => router.push('/applications')}
          />
        ) : canApply(item, today) ? (
          <Button
            size="sm"
            variant="primary"
            label={t.item.apply.event}
            onPress={() => submit(item)}
          />
        ) : (
          <Button size="sm" label={t.common.details} onPress={open} />
        )}
      </View>
    </View>
  );
}
