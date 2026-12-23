import { useState } from 'react';
import { Pressable, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { InfoSheet } from '@/components/sheets/InfoSheet';
import { Fade } from '@/components/ui/Fade';
import { Icon, type IconName } from '@/components/ui/Icon';
import { GroupLabel, ListGroup, ListRow } from '@/components/ui/ListRow';
import { useOverlay } from '@/components/ui/Overlay';
import { ExampleTag } from '@/components/ui/Tag';
import { useToday } from '@/hooks/useToday';
import { useT } from '@/i18n';
import { catalog } from '@/services/catalog';
import { formatItemDate } from '@/services/dates';
import { canApply } from '@/services/status';
import type { ItemType } from '@/types/catalog';

const HIGHLIGHTS: { type: ItemType; icon: IconName }[] = [
  { type: 'event', icon: 'calendar' },
  { type: 'job', icon: 'briefcase' },
  { type: 'grant', icon: 'award' },
];

function PromoRow() {
  const t = useT();
  const router = useRouter();
  const { openSheet } = useOverlay();
  const [introVisible, setIntroVisible] = useState(true);
  const promos: { id: string; title: string; icon: IconName }[] = [
    { id: 'program-it', title: t.menu.promoIt, icon: 'globe' },
    { id: 'startup-workshop', title: t.menu.promoStartup, icon: 'rocket' },
  ];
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
            onPress={() =>
              openSheet(
                <InfoSheet
                  icon="info"
                  title={t.menu.about}
                  paragraphs={[...t.menu.aboutBody, `${t.menu.addressLabel}: ${t.menu.address}`]}
                />,
              )
            }
            accessibilityRole="button"
            className="flex-1 justify-end p-[11px]"
          >
            <Text className="max-w-[100px] font-semibold text-callout text-ink">
              {t.menu.about}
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
            accessibilityLabel={t.menu.hideCard}
            className="absolute right-2 top-2 h-[30px] w-[30px] items-center justify-center rounded-sm bg-night"
          >
            <Icon name="x" size={18} className="text-on-night" />
          </Pressable>
        </View>
      )}
      {promos.map((promo) => (
        <Pressable
          key={promo.id}
          onPress={() => router.push({ pathname: '/item/[id]', params: { id: promo.id } })}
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

interface TileProps {
  icon: IconName;
  title: string;
  onPress: () => void;
}

function MenuTile({ icon, title, onPress }: TileProps) {
  const isNarrow = useWindowDimensions().width < 380;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
      className="w-1/4 items-center gap-2 py-[10px] active:opacity-60"
    >
      <Icon name={icon} size={36} strokeWidth={1.5} className="text-brand" />
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.75}
        className={`text-center font-medium text-ink ${isNarrow ? 'text-micro' : 'text-label'}`}
      >
        {title}
      </Text>
    </Pressable>
  );
}

export default function MenuScreen() {
  const t = useT();
  const router = useRouter();
  const today = useToday();
  const highlights = HIGHLIGHTS.flatMap(({ type, icon }) => {
    const item = catalog.find((entry) => entry.type === type && canApply(entry, today));
    return item ? [{ item, icon }] : [];
  });

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-surface">
      <View className="h-14 items-center justify-center border-b border-border">
        <Text className="font-bold text-[19px] leading-[25px] text-ink">{t.menu.title}</Text>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-bg"
        contentContainerClassName="gap-[14px] pb-4 pt-[14px]"
      >
        <PromoRow />

        {/* Здесь только готовые разделы. Остальные плитки добавит этап 2. */}
        <View className="mx-4 flex-row flex-wrap rounded-lg border border-border bg-surface px-[6px] py-2">
          <MenuTile
            icon="calendar"
            title={t.events.title}
            onPress={() => router.push('/events')}
          />
          <MenuTile
            icon="send"
            title={t.applications.title}
            onPress={() => router.push('/applications')}
          />
          <MenuTile
            icon="heart"
            title={t.favorites.title}
            onPress={() => router.push('/favorites')}
          />
          <MenuTile
            icon="bell"
            title={t.tabs.notifications}
            onPress={() => router.navigate('/notifications')}
          />
        </View>

        <View className="px-4 pt-2">
          <GroupLabel>{t.menu.actions}</GroupLabel>
          <ListGroup>
            <ListRow
              icon="scan"
              title={t.menu.scan}
              onPress={() => router.navigate({ pathname: '/qr', params: { mode: 'scan' } })}
            />
            <ListRow
              icon="id-card"
              title={t.menu.myCode}
              onPress={() => router.navigate({ pathname: '/qr', params: { mode: 'code' } })}
            />
          </ListGroup>
        </View>

        {highlights.length > 0 && (
          <View className="px-4 pt-2">
            <GroupLabel>{t.menu.highlights}</GroupLabel>
            <ListGroup>
              {highlights.map(({ item, icon }) => (
                <ListRow
                  key={item.id}
                  icon={icon}
                  title={item.title}
                  subtitle={formatItemDate(item, t)}
                  trailing={item.example && <ExampleTag />}
                  onPress={() =>
                    router.push({ pathname: '/item/[id]', params: { id: item.id } })
                  }
                />
              ))}
            </ListGroup>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
