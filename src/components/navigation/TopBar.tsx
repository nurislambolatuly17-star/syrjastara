import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { Icon } from '@/components/ui/Icon';
import { useT } from '@/i18n';

/** Назад, а если истории нет (экран открыт первым) — на главную. */
export function useGoBack() {
  const router = useRouter();
  return () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };
}

/** Шапка вложенных экранов: назад · заголовок · действие. */
export function TopBar({ title, action }: { title: string; action?: ReactNode }) {
  const t = useT();
  const goBack = useGoBack();
  return (
    <View className="h-[52px] flex-row items-center px-[6px]">
      <Pressable
        onPress={goBack}
        accessibilityRole="button"
        accessibilityLabel={t.common.back}
        className="h-11 w-11 items-center justify-center rounded-pill active:bg-surface-2"
      >
        <Icon name="chevron-left" size={24} className="text-ink" />
      </Pressable>
      <Text numberOfLines={1} className="flex-1 text-center font-bold text-headline text-ink">
        {title}
      </Text>
      <View className="h-11 w-11 items-center justify-center">{action}</View>
    </View>
  );
}
