import { View } from 'react-native';
import { Image } from 'expo-image';

import { useT } from '@/i18n';
import type { CatalogItem, TopicId } from '@/types/catalog';

// Обложка без постера: геометрия из цветов знака, своя для каждой темы.
const SHAPES: Record<TopicId, [string, string, string]> = {
  center: ['bg-brand-vivid', 'bg-job', 'bg-event'],
  business: ['bg-job', 'bg-grant', 'bg-brand-vivid'],
  it: ['bg-event', 'bg-brand-vivid', 'bg-grant'],
  volunteer: ['bg-news', 'bg-event', 'bg-job'],
};

export function CoverArt({ topic }: { topic: TopicId }) {
  const [large, medium, small] = SHAPES[topic];
  return (
    <View className="flex-1 overflow-hidden bg-night">
      <View className="absolute -bottom-24 -right-14 h-72 w-72 rounded-pill border border-silver opacity-30" />
      <View className={`absolute -bottom-20 right-3 h-44 w-44 rounded-pill ${large}`} />
      <View className={`absolute -top-6 left-[38%] h-20 w-20 rounded-[18px] ${medium}`} />
      <View className={`absolute -top-5 left-[14%] h-16 w-16 rounded-pill ${small}`} />
    </View>
  );
}

/** Обложка карточки. Пропорции постоянные, поэтому текст постера не режется. */
export function ItemCover({ item }: { item: CatalogItem }) {
  const t = useT();
  if (item.poster === undefined) {
    return (
      <View className="h-[140px]">
        <CoverArt topic={item.topic} />
      </View>
    );
  }
  return (
    <Image
      source={item.poster}
      style={{ width: '100%', aspectRatio: 2.2 }}
      contentFit="cover"
      contentPosition={item.posterPosition}
      accessibilityLabel={t.home.poster(item.title)}
    />
  );
}
