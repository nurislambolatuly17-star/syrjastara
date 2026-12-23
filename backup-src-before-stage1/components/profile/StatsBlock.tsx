import { Text, View } from 'react-native';

import { Icon } from '@/components/ui/Icon';
import { formatNumber } from '@/services/format';
import type { ProfileStats, Quest } from '@/types/profile';

interface StatsBlockProps {
  stats: ProfileStats;
  quests: Quest[];
}

export function StatsBlock({ stats, quests }: StatsBlockProps) {
  const completed = quests.filter((quest) => quest.completed).length;
  const columns = [
    { label: 'Уровень', value: stats.level },
    { label: 'Квесты', value: quests.length - completed },
    { label: 'Выполнено', value: completed },
  ];

  return (
    <View className="gap-[14px]">
      <View className="flex-row gap-[10px]">
        <View className="flex-[1.25] justify-center gap-[6px] rounded-md bg-grant-tint p-3">
          <View className="flex-row items-center gap-[6px]">
            <View className="h-[22px] w-[22px] items-center justify-center rounded-[6px] bg-grant">
              <Text className="font-bold text-[10px] leading-[14px] text-night">XP</Text>
            </View>
            <Text className="font-extrabold text-headline text-grant-ink">
              {formatNumber(stats.xp)}
            </Text>
            <Text numberOfLines={1} className="shrink font-bold text-body text-ink">
              ур. {stats.level}
            </Text>
          </View>
          <View className="h-[5px] overflow-hidden rounded-pill bg-surface-3">
            <View
              className="h-full rounded-pill bg-grant"
              style={{ width: `${stats.xpProgressPercent}%` }}
            />
          </View>
          <Text className="font-medium text-caption text-muted">
            {formatNumber(stats.xpRemaining)} XP до уровня {stats.level + 1}
          </Text>
        </View>

        <View className="flex-1 overflow-hidden rounded-md border-[1.5px] border-dashed border-brand bg-brand-tint">
          <View className="min-h-[46px] flex-1 flex-row items-center justify-center gap-[6px] rounded-b-md bg-surface-2">
            <Icon name="flame" size={20} strokeWidth={2} className="text-job" />
            <Text className="font-extrabold text-[18px] leading-[24px] text-job-ink">
              {formatNumber(stats.coins)}
            </Text>
          </View>
          <Text className="p-2 text-center font-semibold text-caption text-brand-ink">
            жас-коинов
          </Text>
        </View>
      </View>

      <View className="flex-row rounded-md bg-surface-2">
        {columns.map((column, index) => (
          <View
            key={column.label}
            className={`flex-1 items-center gap-[2px] px-1 py-[14px] ${
              index > 0 ? 'border-l border-border' : ''
            }`}
          >
            <Text className="font-extrabold text-[22px] leading-[28px] text-ink">
              {column.value}
            </Text>
            <Text className="font-semibold text-label text-muted">{column.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
