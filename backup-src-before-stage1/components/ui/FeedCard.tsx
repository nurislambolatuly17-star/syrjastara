import { Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';

import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { CATEGORY } from '@/constants/theme';
import { comingSoon } from '@/services/comingSoon';
import type { FeedItem } from '@/types/feed';

export function FeedCard({ item }: { item: FeedItem }) {
  const style = CATEGORY[item.type];
  return (
    <View className="mx-4 mb-3 overflow-hidden rounded-lg border border-border bg-surface">
      <View className={`h-[5px] ${style.strip}`} />
      {item.poster !== undefined && (
        <Image
          source={item.poster}
          style={{ width: '100%', height: 170 }}
          contentFit="cover"
          contentPosition={item.posterPosition}
          accessibilityLabel={`Постер: ${item.title}`}
        />
      )}
      <View className="gap-3 px-[18px] pb-[14px] pt-[17px]">
        <Badge category={item.type} />
        <Text numberOfLines={3} className="font-bold text-headline text-ink">
          {item.title}
        </Text>
        <View className="gap-2">
          {item.meta.map((meta) => (
            <View key={meta.label} className="flex-row items-center gap-2">
              <Icon
                name={meta.icon}
                size={18}
                className={meta.highlight ? 'text-brand' : 'text-muted'}
              />
              <Text
                className={`shrink text-callout ${
                  meta.highlight ? 'font-bold text-brand' : 'font-medium text-muted'
                }`}
              >
                {meta.label}
              </Text>
            </View>
          ))}
        </View>
      </View>
      <Pressable
        onPress={() => comingSoon(item.title)}
        accessibilityRole="button"
        accessibilityLabel={`Подробнее: ${item.title}`}
        className="flex-row items-center justify-end gap-[6px] border-t border-border px-[18px] py-3 active:bg-surface-2"
      >
        <Text className={`font-semibold text-body ${style.ink}`}>Подробнее</Text>
        <Icon name="arrow-right" size={18} strokeWidth={2} className={style.ink} />
      </Pressable>
    </View>
  );
}
