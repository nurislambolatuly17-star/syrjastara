import { Text, View } from 'react-native';

import { ReviewSheet } from '@/components/sheets/ReviewSheet';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { useOverlay } from '@/components/ui/Overlay';
import { SheetHeader } from '@/components/ui/SheetHeader';
import { useT } from '@/i18n';
import { formatMoment } from '@/services/dates';
import { POINTS_PER_CHECK_IN } from '@/services/levels';
import type { CatalogItem } from '@/types/catalog';

export function CheckInSheet({ item, at }: { item: CatalogItem; at: string }) {
  const t = useT();
  const { closeSheet, openSheet } = useOverlay();
  return (
    <View>
      <SheetHeader icon="circle-check" title={t.qr.successTitle} body={t.qr.successBody} />
      <View className="flex-row items-center gap-3 rounded-lg border border-border p-4">
        <Icon name="calendar" size={24} className="text-brand" />
        <View className="flex-1">
          <Text className="font-semibold text-row text-ink">{item.title}</Text>
          <Text className="font-medium text-caption text-muted">{formatMoment(at, t)}</Text>
        </View>
        <View className="h-9 flex-row items-center gap-1 rounded-pill bg-job-tint px-3">
          <Icon name="flame" size={16} strokeWidth={2} className="text-job" />
          <Text className="font-bold text-callout text-job-ink">+{POINTS_PER_CHECK_IN}</Text>
        </View>
      </View>
      <View className="flex-row gap-[10px] pt-4">
        <Button
          label={t.item.review}
          className="flex-1"
          onPress={() => openSheet(<ReviewSheet item={item} />)}
        />
        <Button variant="primary" label={t.common.done} className="flex-1" onPress={closeSheet} />
      </View>
    </View>
  );
}
