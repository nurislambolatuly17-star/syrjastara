import { Text, View } from 'react-native';

import { useT } from '@/i18n';
import type { ItemStatus } from '@/services/status';

type TagTone = 'neutral' | 'brand' | 'event' | 'job';

const TONE: Record<TagTone, { box: string; ink: string }> = {
  neutral: { box: 'bg-surface-3', ink: 'text-muted' },
  brand: { box: 'bg-brand-tint', ink: 'text-brand-ink' },
  event: { box: 'bg-event-tint', ink: 'text-event-ink' },
  job: { box: 'bg-job-tint', ink: 'text-job-ink' },
};

export function Tag({ label, tone = 'neutral' }: { label: string; tone?: TagTone }) {
  return (
    <View className={`h-7 justify-center self-start rounded-sm px-[10px] ${TONE[tone].box}`}>
      <Text className={`font-semibold text-caption ${TONE[tone].ink}`}>{label}</Text>
    </View>
  );
}

const STATUS_TONE: Record<ItemStatus, TagTone> = {
  ongoing: 'brand',
  upcoming: 'event',
  open: 'brand',
  finished: 'neutral',
  closed: 'neutral',
};

export function StatusTag({ status }: { status: ItemStatus }) {
  const t = useT();
  return <Tag label={t.status[status]} tone={STATUS_TONE[status]} />;
}

/** Обязательная пометка у выдуманных записей. */
export function ExampleTag() {
  const t = useT();
  return <Tag label={t.common.example} tone="job" />;
}
