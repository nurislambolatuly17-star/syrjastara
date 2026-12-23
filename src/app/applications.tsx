import { FlatList, Pressable, Text, View } from 'react-native';
import type { ListRenderItem } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TopBar } from '@/components/navigation/TopBar';
import { ConfirmSheet } from '@/components/sheets/ConfirmSheet';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { useOverlay } from '@/components/ui/Overlay';
import { ExampleTag, Tag } from '@/components/ui/Tag';
import { CATEGORY } from '@/constants/theme';
import { useAppData } from '@/hooks/useAppData';
import { useT } from '@/i18n';
import { getItem } from '@/services/catalog';
import { formatMoment } from '@/services/dates';
import type { CatalogItem } from '@/types/catalog';

interface Row {
  item: CatalogItem;
  at: string;
}

function ApplicationCard({ item, at }: Row) {
  const t = useT();
  const router = useRouter();
  const { openSheet, toast } = useOverlay();
  const { data, withdraw } = useAppData();
  const checkedIn = data.checkIns.some((entry) => entry.itemId === item.id);
  const style = CATEGORY[item.type];
  return (
    <View className="mx-4 mb-3 overflow-hidden rounded-lg border border-border bg-surface">
      <View className={`h-[5px] ${style.strip}`} />
      <View className="gap-3 p-[18px] pb-[14px]">
        <View className="flex-row flex-wrap gap-2">
          <Badge category={item.type} />
          <Tag label={checkedIn ? t.item.checkedIn : t.applications.status} tone="brand" />
          {item.example && <ExampleTag />}
        </View>
        <Text className="font-bold text-headline text-ink">{item.title}</Text>
        <Text className="font-medium text-callout text-muted">
          {t.applications.submitted(formatMoment(at, t))}
        </Text>
      </View>
      <View className="flex-row justify-between border-t border-border px-[18px]">
        {checkedIn ? (
          <View />
        ) : (
          <Pressable
            onPress={() =>
              openSheet(
                <ConfirmSheet
                  icon="undo"
                  title={t.applications.withdrawTitle}
                  body={item.title}
                  confirmLabel={t.applications.withdraw}
                  onConfirm={() => {
                    withdraw(item.id);
                    toast(t.applications.withdrawDone);
                  }}
                />,
              )
            }
            accessibilityRole="button"
            className="h-12 justify-center pr-6 active:opacity-60"
          >
            <Text className="font-semibold text-body text-danger-ink">
              {t.applications.withdraw}
            </Text>
          </Pressable>
        )}
        <Pressable
          onPress={() => router.push({ pathname: '/item/[id]', params: { id: item.id } })}
          accessibilityRole="button"
          className="h-12 justify-center pl-6 active:opacity-60"
        >
          <Text className={`font-semibold text-body ${style.ink}`}>{t.applications.open}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const renderRow: ListRenderItem<Row> = ({ item }) => <ApplicationCard {...item} />;
const keyByItem = (row: Row) => row.item.id;

export default function ApplicationsScreen() {
  const t = useT();
  const router = useRouter();
  const { data } = useAppData();
  const rows = data.applications.flatMap(({ itemId, at }) => {
    const item = getItem(itemId);
    return item ? [{ item, at }] : [];
  });
  return (
    <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-surface">
      <TopBar title={t.applications.title} />
      <FlatList
        data={rows}
        keyExtractor={keyByItem}
        renderItem={renderRow}
        ListEmptyComponent={
          <EmptyState
            icon="send"
            title={t.applications.emptyTitle}
            body={t.applications.emptyBody}
            action={{ label: t.applications.emptyAction, onPress: () => router.push('/events') }}
          />
        }
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-bg"
        contentContainerClassName="pb-3 pt-4"
      />
    </SafeAreaView>
  );
}
