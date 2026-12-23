import { useState } from 'react';
import {
  FlatList,
  Text,
  useWindowDimensions,
  View,
  type ListRenderItem,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';

import { Button } from '@/components/ui/Button';
import { StatusTag } from '@/components/ui/Tag';
import { useToday } from '@/hooks/useToday';
import { useT } from '@/i18n';
import { catalog } from '@/services/catalog';
import { formatItemDate } from '@/services/dates';
import { getStatus } from '@/services/status';
import type { CatalogItem } from '@/types/catalog';

const slides = catalog.filter((item) => item.poster !== undefined).reverse();
const keyById = (item: CatalogItem) => item.id;

/** Постер виден целиком, текст и кнопка — рядом, точки — под слайдом. */
function Slide({ item, width }: { item: CatalogItem; width: number }) {
  const t = useT();
  const router = useRouter();
  const today = useToday();
  return (
    <View className="h-[212px] flex-row items-center gap-4 px-4 pt-3" style={{ width }}>
      <View className="flex-1 items-start gap-2">
        <StatusTag status={getStatus(item, today)} />
        <Text numberOfLines={3} className="font-extrabold text-title-2 text-on-night">
          {item.shortTitle ?? item.title}
        </Text>
        <Text className="font-medium text-callout text-silver">{formatItemDate(item, t)}</Text>
        <Button
          size="sm"
          variant="primary"
          label={t.common.details}
          className="mt-1"
          onPress={() => router.push({ pathname: '/item/[id]', params: { id: item.id } })}
        />
      </View>
      <View className="h-[196px] w-[151px] overflow-hidden rounded-md">
        <Image
          source={item.poster}
          style={{ width: '100%', height: '100%' }}
          contentFit="contain"
          accessibilityLabel={t.home.poster(item.title)}
        />
      </View>
    </View>
  );
}

export function BannerCarousel() {
  const { width } = useWindowDimensions();
  const [page, setPage] = useState(0);

  const renderSlide: ListRenderItem<CatalogItem> = ({ item }) => (
    <Slide item={item} width={width} />
  );
  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setPage(Math.round(event.nativeEvent.contentOffset.x / width));
  };

  return (
    <View className="bg-night pb-[34px]">
      <FlatList
        horizontal
        pagingEnabled
        data={slides}
        extraData={width}
        keyExtractor={keyById}
        renderItem={renderSlide}
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
      />
      <View className="mt-3 flex-row gap-[5px] px-4">
        {slides.map((slide, index) => (
          <View
            key={slide.id}
            className={`h-[6px] rounded-pill ${
              index === page ? 'w-5 bg-brand-vivid' : 'w-[6px] bg-on-night opacity-40'
            }`}
          />
        ))}
      </View>
    </View>
  );
}
