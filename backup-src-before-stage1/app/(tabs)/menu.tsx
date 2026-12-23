import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Fade } from '@/components/ui/Fade';
import { Icon, type IconName } from '@/components/ui/Icon';
import { GroupLabel, ListGroup, ListRow } from '@/components/ui/ListRow';
import { comingSoon } from '@/services/comingSoon';
import { menuItems } from '@/services/mock/menu';
import type { MenuItem } from '@/types/menu';

const PROMOS: { id: string; title: string; icon: IconName }[] = [
  { id: 'it', title: 'Войти в IT', icon: 'globe' },
  { id: 'startup', title: 'Стартап с нуля', icon: 'rocket' },
];

const HIGHLIGHTS: { id: string; icon: IconName; title: string; subtitle: string }[] = [
  {
    id: 'grant',
    icon: 'award',
    title: 'Подать заявку на грант «Болашак»',
    subtitle: 'до 31 июля 2025',
  },
  {
    id: 'forum',
    icon: 'calendar',
    title: 'Зарегистрироваться на форум',
    subtitle: '15 июня, Алматы',
  },
  {
    id: 'internship',
    icon: 'briefcase',
    title: 'Найти стажировку',
    subtitle: '6 актуальных позиций',
  },
];

function PromoRow() {
  const [introVisible, setIntroVisible] = useState(true);
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="gap-[10px] px-4"
    >
      {introVisible && (
        <View className="h-28 w-[150px] overflow-hidden rounded-[16px] border-[1.5px] border-dashed border-brand bg-surface">
          <Fade className="text-brand-tint" />
          <Pressable
            onPress={() => comingSoon('Что такое Жастар Орталығы?')}
            accessibilityRole="button"
            className="flex-1 justify-end p-[11px]"
          >
            <Text className="max-w-[100px] font-semibold text-callout text-ink">
              Что такое Жастар Орталығы?
            </Text>
          </Pressable>
          <View
            pointerEvents="none"
            className="absolute -bottom-3 -right-3 h-[58px] w-[58px] overflow-hidden rounded-pill"
          >
            <Image
              source={require('@/assets/images/jo-mark-badge.png')}
              style={{ width: '100%', height: '100%' }}
            />
          </View>
          <Pressable
            onPress={() => setIntroVisible(false)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Скрыть карточку"
            className="absolute right-2 top-2 h-[30px] w-[30px] items-center justify-center rounded-sm bg-night"
          >
            <Icon name="x" size={18} className="text-on-night" />
          </Pressable>
        </View>
      )}
      {PROMOS.map((promo) => (
        <Pressable
          key={promo.id}
          onPress={() => comingSoon(promo.title)}
          accessibilityRole="button"
          className="h-28 w-[150px] justify-end overflow-hidden rounded-[16px] border-[1.5px] border-brand bg-surface p-[11px]"
        >
          <Fade className="text-brand-tint" />
          <View className="absolute right-[10px] top-[10px]">
            <Icon name={promo.icon} size={24} strokeWidth={1.5} className="text-ink" />
          </View>
          <Text className="font-semibold text-callout text-ink">{promo.title}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

function MenuTile({ item }: { item: MenuItem }) {
  const isNew = item.badgeKind === 'status' && item.statusLabel === 'NEW';
  const details = item.badgeKind === 'count' ? `${item.count} ${item.subtitle}` : item.subtitle;
  return (
    <Pressable
      onPress={() => comingSoon(item.title)}
      accessibilityRole="button"
      accessibilityLabel={`${item.title}, ${details}`}
      className="w-1/4 items-center gap-2 py-[10px] active:opacity-60"
    >
      <Icon name={item.icon} size={36} strokeWidth={1.5} className="text-brand" />
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.75}
        className="text-center font-medium text-label text-ink"
      >
        {item.title}
      </Text>
      {isNew && (
        <View className="absolute left-1/2 top-0 h-5 justify-center rounded-pill bg-danger px-[7px]">
          <Text className="font-bold text-micro text-on-danger">NEW</Text>
        </View>
      )}
    </Pressable>
  );
}

export default function MenuScreen() {
  const router = useRouter();
  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-surface">
      <View className="h-14 items-center justify-center border-b border-border">
        <Text className="font-bold text-[19px] leading-[25px] text-ink">Меню</Text>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-bg"
        contentContainerClassName="gap-[14px] pb-4 pt-[14px]"
      >
        <PromoRow />

        {/* Восемь разделов фиксированы, прокрутки внутри нет — обычный .map. */}
        <View className="mx-4 flex-row flex-wrap rounded-lg border border-border bg-surface px-[6px] py-2">
          {menuItems.map((item) => (
            <MenuTile key={item.id} item={item} />
          ))}
        </View>

        <View className="px-4 pt-2">
          <GroupLabel>Быстрые действия</GroupLabel>
          <ListGroup>
            <ListRow
              icon="file-text"
              title="Конструктор резюме"
              onPress={() => comingSoon('Конструктор резюме')}
            />
            <ListRow
              icon="scan"
              title="Отметиться по QR"
              onPress={() => router.navigate('/qr')}
            />
            <ListRow icon="send" title="Мои заявки" onPress={() => comingSoon('Мои заявки')} />
            <ListRow
              icon="help"
              title="Задать вопрос"
              onPress={() => comingSoon('Задать вопрос')}
            />
          </ListGroup>
        </View>

        <View className="px-4 pt-2">
          <GroupLabel>Актуальное</GroupLabel>
          <ListGroup>
            {HIGHLIGHTS.map((item) => (
              <ListRow
                key={item.id}
                icon={item.icon}
                title={item.title}
                subtitle={item.subtitle}
                onPress={() => comingSoon(item.title)}
              />
            ))}
          </ListGroup>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
