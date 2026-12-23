import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Input } from '@/components/ui/Input';
import { useOverlay } from '@/components/ui/Overlay';
import { SheetHeader } from '@/components/ui/SheetHeader';
import { useAppData } from '@/hooks/useAppData';
import { useT } from '@/i18n';
import type { CatalogItem } from '@/types/catalog';

const MAX_LENGTH = 300;
const RATINGS = [1, 2, 3, 4, 5];

export function ReviewSheet({ item }: { item: CatalogItem }) {
  const t = useT();
  const { closeSheet, toast } = useOverlay();
  const { data, addReview } = useAppData();
  const saved = data.reviews.find((entry) => entry.itemId === item.id);
  const [rating, setRating] = useState(saved?.rating ?? 0);
  const [text, setText] = useState(saved?.text ?? '');

  return (
    <View>
      <SheetHeader title={t.review.title} body={item.shortTitle ?? item.title} />
      <View className="flex-row justify-center gap-1">
        {RATINGS.map((value) => (
          <Pressable
            key={value}
            onPress={() => setRating(value)}
            accessibilityRole="button"
            accessibilityLabel={t.review.star(value)}
            accessibilityState={{ selected: value <= rating }}
            className="h-12 w-12 items-center justify-center"
          >
            <Icon
              name="star"
              size={34}
              filled={value <= rating}
              className={value <= rating ? 'text-job' : 'text-subtle'}
            />
          </Pressable>
        ))}
      </View>
      <View className="mt-4 rounded-md bg-surface-2 p-[14px]">
        <Input
          multiline
          value={text}
          onChangeText={setText}
          maxLength={MAX_LENGTH}
          placeholder={t.review.placeholder}
          textAlignVertical="top"
          accessibilityLabel={t.review.title}
          className="h-24 p-0 font-sans text-[15px] text-ink"
        />
      </View>
      <Text className="pt-1 text-right font-medium text-label text-muted">
        {text.length}/{MAX_LENGTH}
      </Text>
      <Button
        variant="primary"
        label={t.review.submit}
        disabled={rating === 0}
        className="mt-3"
        onPress={() => {
          addReview(item.id, rating, text);
          closeSheet();
          toast(t.review.thanks);
        }}
      />
    </View>
  );
}
