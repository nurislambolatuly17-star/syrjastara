import { Pressable, Text, View } from 'react-native';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/ui/Icon';
import { useNotifications } from '@/hooks/useNotifications';
import { useAccount } from '@/hooks/useAuth';
import { useT, type Strings } from '@/i18n';
import { getInitials } from '@/services/format';

interface TabConfig {
  /** Совпадает с именем файла маршрута в src/app/(tabs)/. */
  routeName: string;
  icon: IconName;
  label: keyof Strings['tabs'];
}

const TAB_ORDER: TabConfig[] = [
  { routeName: 'index', icon: 'home', label: 'home' },
  { routeName: 'qr', icon: 'scan', label: 'qr' },
  { routeName: 'menu', icon: 'grid', label: 'menu' },
  { routeName: 'notifications', icon: 'bell', label: 'notifications' },
  { routeName: 'profile', icon: 'user', label: 'profile' },
];

/** Стоит в потоке под экраном, поэтому никогда не перекрывает контент. */
export function CustomTabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const t = useT();
  const { name } = useAccount();
  const { unreadCount } = useNotifications();

  // Экран может спрятать панель (режим сканирования QR).
  const focused = descriptors[state.routes[state.index].key];
  if (focused.options.tabBarStyle !== undefined) return null;

  return (
    <View
      className="flex-row border-t border-border bg-surface pt-2"
      style={{ paddingBottom: Math.max(insets.bottom, 10) }}
    >
      {TAB_ORDER.map((tab) => {
        const routeIndex = state.routes.findIndex((route) => route.name === tab.routeName);
        if (routeIndex === -1) return null;

        const route = state.routes[routeIndex];
        const isFocused = state.index === routeIndex;
        const color = isFocused ? 'text-brand' : 'text-muted';

        const onPress = () => {
          const event = emitter.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigateToTab(route.key);
          }
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            className="flex-1 items-center gap-1"
            accessibilityRole="button"
            accessibilityLabel={t.tabs[tab.label]}
            accessibilityState={isFocused ? { selected: true } : {}}
          >
            <View className="h-[30px] items-center justify-center">
              {tab.routeName === 'profile' ? (
                <View
                  className={`h-[30px] w-[30px] items-center justify-center rounded-pill border-2 bg-surface-2 ${
                    isFocused ? 'border-brand' : 'border-silver'
                  }`}
                >
                  <Text className={`font-bold text-micro ${isFocused ? 'text-brand' : 'text-ink'}`}>
                    {getInitials(name)}
                  </Text>
                </View>
              ) : (
                <Icon name={tab.icon} size={25} className={color} />
              )}
              {tab.routeName === 'notifications' && unreadCount > 0 && (
                <View className="absolute -top-[3px] left-[13px] h-[18px] min-w-[18px] items-center justify-center rounded-pill bg-danger px-[5px]">
                  <Text className="font-bold text-micro text-on-danger">{unreadCount}</Text>
                </View>
              )}
            </View>
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
              className={`font-medium text-micro ${color}`}
            >
              {t.tabs[tab.label]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
