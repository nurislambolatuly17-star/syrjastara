import { Pressable, Text, useWindowDimensions, View } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';

import { Icon } from '@/components/ui/Icon';
import { useAppData } from '@/hooks/useAppData';
import { useNotifications } from '@/hooks/useNotifications';
import { useT } from '@/i18n';
import { formatNumber } from '@/services/format';

/** Закреплённая шапка. Нажатие на логотип или название поднимает список вверх. */
export function AppBar({ onPressTitle }: { onPressTitle: () => void }) {
  const router = useRouter();
  const t = useT();
  const isNarrow = useWindowDimensions().width < 380;
  const { points } = useAppData();
  const { unreadCount } = useNotifications();

  return (
    <View className="h-[60px] flex-row items-center border-b border-border bg-surface pl-4 pr-[10px]">
      <Pressable
        onPress={onPressTitle}
        accessibilityRole="button"
        accessibilityLabel={t.appName}
        className="h-full flex-1 flex-row items-center gap-2"
      >
        <View className="h-10 w-10 overflow-hidden rounded-pill border-2 border-silver">
          <Image
            source={require('@/assets/images/jo-mark-badge.png')}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
        </View>
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.8}
          className={`flex-1 font-bold text-ink ${isNarrow ? 'text-callout' : 'text-headline'}`}
        >
          {t.appName}
        </Text>
      </Pressable>

      <Pressable
        onPress={() => router.navigate('/favorites')}
        accessibilityRole="button"
        accessibilityLabel={t.favorites.title}
        className="h-11 w-8 items-center justify-center"
      >
        <Icon name="heart" size={23} className="text-ink" />
      </Pressable>
      <Pressable
        onPress={() => router.navigate('/notifications')}
        accessibilityRole="button"
        accessibilityLabel={`${t.tabs.notifications}: ${unreadCount}`}
        className="mr-2 h-11 w-9 items-center justify-center"
      >
        <Icon name="bell" size={23} className="text-ink" />
        {unreadCount > 0 && (
          <View className="absolute right-0 top-[3px] h-[18px] min-w-[18px] items-center justify-center rounded-pill bg-danger px-[5px]">
            <Text className="font-bold text-micro text-on-danger">{unreadCount}</Text>
          </View>
        )}
      </Pressable>
      <View
        accessible
        accessibilityLabel={t.profile.points(formatNumber(points))}
        className="h-9 flex-row items-center gap-1 rounded-pill bg-surface-2 pl-2 pr-[10px]"
      >
        <Icon name="flame" size={18} strokeWidth={2} className="text-job" />
        <Text className="font-bold text-body text-ink">{formatNumber(points)}</Text>
      </View>
    </View>
  );
}
