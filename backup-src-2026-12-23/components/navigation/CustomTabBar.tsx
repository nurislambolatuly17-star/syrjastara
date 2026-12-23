import type { ComponentProps } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProjectColors } from '@/constants/colors';

type FeatherIconName = ComponentProps<typeof Feather>['name'];

interface TabConfig {
  /** Совпадает с именем файла маршрута в src/app/(tabs)/. */
  routeName: string;
  icon: FeatherIconName;
  label: string;
}

// Порядок и состав вкладок — по макетам (Главная · Меню · QR-код ·
// Уведомления · Профиль). Он не совпадает с порядком регистрации
// Tabs.Screen в (tabs)/_layout.tsx (index, qr, menu, ...) — тот файл
// эта задача не разрешает трогать, поэтому нужный порядок и иконки
// берутся отсюда, а не из state.routes напрямую.
const TAB_ORDER: TabConfig[] = [
  { routeName: 'index', icon: 'home', label: 'Главная' },
  { routeName: 'menu', icon: 'grid', label: 'Меню' },
  { routeName: 'qr', icon: 'maximize', label: 'QR-код' },
  { routeName: 'notifications', icon: 'bell', label: 'Уведомл.' },
  { routeName: 'profile', icon: 'user', label: 'Профиль' },
];

const CONTAINER_CLASS = Platform.select({
  ios: 'absolute inset-x-4 flex-row items-center justify-around rounded-3xl bg-ink/95 px-2 shadow-2xl',
  default: 'absolute inset-x-0 bottom-0 flex-row border-t border-border bg-white px-1 pt-3',
})!;

const TAB_CLASS = Platform.select({
  ios: 'items-center justify-center gap-1',
  default: 'flex-1 items-center gap-1',
})!;

export function CustomTabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className={CONTAINER_CLASS}
      style={
        Platform.OS === 'ios'
          ? { bottom: insets.bottom + 26, height: 64 }
          : { paddingBottom: insets.bottom, height: 80 + insets.bottom }
      }
    >
      {TAB_ORDER.map((tab) => {
        const routeIndex = state.routes.findIndex((route) => route.name === tab.routeName);
        if (routeIndex === -1) return null;

        const route = state.routes[routeIndex];
        const isFocused = state.index === routeIndex;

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
            className={TAB_CLASS}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
          >
            {Platform.OS === 'ios' ? (
              <>
                <Feather
                  name={tab.icon}
                  size={22}
                  color={isFocused ? ProjectColors.primary : ProjectColors.navIdle}
                />
                {isFocused && <View className="h-1 w-1 rounded-full bg-primary" />}
              </>
            ) : (
              <>
                <View
                  className={
                    isFocused
                      ? 'h-8 w-16 items-center justify-center rounded-2xl bg-primarySoft'
                      : 'h-8 w-16 items-center justify-center rounded-2xl'
                  }
                >
                  <Feather
                    name={tab.icon}
                    size={24}
                    color={isFocused ? ProjectColors.primaryDark : ProjectColors.muted}
                  />
                </View>
                <Text
                  className={
                    isFocused ? 'text-xs font-bold text-ink' : 'text-xs font-medium text-muted'
                  }
                >
                  {tab.label}
                </Text>
              </>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}
