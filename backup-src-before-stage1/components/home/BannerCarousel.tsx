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

import { Fade } from '@/components/ui/Fade';
import { bannerSlides } from '@/services/mock/feed';
import type { BannerSlide } from '@/types/feed';

const keyById = (item: BannerSlide) => item.id;

export function BannerCarousel() {
  const { width } = useWindowDimensions();
  const [page, setPage] = useState(0);

  const renderSlide: ListRenderItem<BannerSlide> = ({ item }) => (
    <View className="h-[210px] overflow-hidden bg-night" style={{ width }}>
      <Image
        source={item.poster}
        style={{ width: '100%', height: '100%' }}
        contentFit="cover"
        contentPosition={item.posterPosition}
        accessibilityLabel={`Постер: ${item.title}`}
      />
      {item.kicker !== undefined && (
        <>
          <Fade className="text-night" />
          <Fade direction="left" className="text-night" />
          <View className="absolute bottom-[50px] left-[18px] right-[110px] gap-[6px]">
            <Text className="font-bold text-label uppercase tracking-[1px] text-brand-vivid">
              {item.kicker}
            </Text>
            <Text className="font-extrabold text-[24px] leading-[28px] text-on-night">
              {item.title}
            </Text>
          </View>
        </>
      )}
    </View>
  );

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setPage(Math.round(event.nativeEvent.contentOffset.x / width));
  };

  return (
    <View className="bg-night">
      <FlatList
        horizontal
        pagingEnabled
        data={bannerSlides}
        extraData={width}
        keyExtractor={keyById}
        renderItem={renderSlide}
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
      />
      <View pointerEvents="none" className="absolute bottom-8 left-[18px] flex-row gap-[5px]">
        {bannerSlides.map((slide, index) => (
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
