import { FlatList } from 'react-native';
import type { ListRenderItem } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TopBar } from '@/components/navigation/TopBar';
import { EmptyState } from '@/components/ui/EmptyState';
import { FeedCard } from '@/components/ui/FeedCard';
import { useAppData } from '@/hooks/useAppData';
import { useT } from '@/i18n';
import { getItem } from '@/services/catalog';
import type { CatalogItem } from '@/types/catalog';

const renderCard: ListRenderItem<CatalogItem> = ({ item }) => <FeedCard item={item} />;
const keyById = (item: CatalogItem) => item.id;

export default function FavoritesScreen() {
  const t = useT();
  const router = useRouter();
  const { data } = useAppData();
  const items = data.favorites.flatMap((id) => getItem(id) ?? []);
  return (
    <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-surface">
      <TopBar title={t.favorites.title} />
      <FlatList
        data={items}
        keyExtractor={keyById}
        renderItem={renderCard}
        ListEmptyComponent={
          <EmptyState
            icon="heart"
            title={t.favorites.emptyTitle}
            body={t.favorites.emptyBody}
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
