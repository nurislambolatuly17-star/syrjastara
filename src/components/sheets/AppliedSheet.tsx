import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { Button } from '@/components/ui/Button';
import { useOverlay } from '@/components/ui/Overlay';
import { SheetHeader } from '@/components/ui/SheetHeader';
import { ExampleTag } from '@/components/ui/Tag';
import { useT } from '@/i18n';
import type { CatalogItem } from '@/types/catalog';

export function AppliedSheet({ item }: { item: CatalogItem }) {
  const t = useT();
  const router = useRouter();
  const { closeSheet } = useOverlay();
  return (
    <View>
      <SheetHeader icon="send" title={t.item.appliedTitle} body={t.item.appliedBody} />
      <View className="gap-3 rounded-lg border border-border p-4">
        <Text className="font-semibold text-body text-ink">{item.title}</Text>
        {item.example && (
          <View className="flex-row items-center gap-3">
            <ExampleTag />
            <Text className="flex-1 font-medium text-caption text-muted">
              {t.item.exampleNote}
            </Text>
          </View>
        )}
      </View>
      <View className="flex-row gap-[10px] pt-4">
        <Button
          label={t.item.myApplications}
          className="flex-1"
          onPress={() => {
            closeSheet();
            router.push('/applications');
          }}
        />
        <Button variant="primary" label={t.common.done} className="flex-1" onPress={closeSheet} />
      </View>
    </View>
  );
}
