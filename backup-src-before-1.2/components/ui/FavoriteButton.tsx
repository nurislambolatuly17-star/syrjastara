import { Pressable, View } from 'react-native';

import { Icon } from '@/components/ui/Icon';
import { useOverlay } from '@/components/ui/Overlay';
import { useAppData } from '@/hooks/useAppData';
import { useT } from '@/i18n';

/** Сердечко на карточке. night — вариант для тёмной шапки. */
export function FavoriteButton({ itemId, night = false }: { itemId: string; night?: boolean }) {
  const t = useT();
  const { toast } = useOverlay();
  const { data, toggleFavorite } = useAppData();
  const active = data.favorites.includes(itemId);
  return (
    <Pressable
      onPress={() => {
        toggleFavorite(itemId);
        toast(active ? t.favorites.removed : t.favorites.added);
      }}
      accessibilityRole="button"
      accessibilityLabel={active ? t.common.unfavorite : t.common.favorite}
      accessibilityState={{ selected: active }}
      className="h-11 w-11 items-center justify-center active:opacity-60"
    >
      {night && <View className="absolute inset-0 rounded-pill bg-on-night opacity-15" />}
      <Icon
        name="heart"
        size={22}
        filled={active}
        className={active ? 'text-danger' : night ? 'text-on-night' : 'text-muted'}
      />
    </Pressable>
  );
}
