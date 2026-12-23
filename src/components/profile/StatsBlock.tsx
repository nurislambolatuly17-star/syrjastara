import { Text, View } from 'react-native';

import { Icon } from '@/components/ui/Icon';
import { useAppData } from '@/hooks/useAppData';
import { useT } from '@/i18n';
import { formatNumber } from '@/services/format';
import { getLevel } from '@/services/levels';

/** Уровень и счётчики. Все числа — из действий пользователя. */
export function StatsBlock() {
  const t = useT();
  const { data, points } = useAppData();
  const level = getLevel(points);
  const columns = [
    { label: t.profile.stats.applications, value: data.applications.length },
    { label: t.profile.stats.favorites, value: data.favorites.length },
    { label: t.profile.stats.reviews, value: data.reviews.length },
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
              {formatNumber(points)}
            </Text>
            <Text numberOfLines={1} className="shrink font-bold text-body text-ink">
              {t.levels[level.index]}
            </Text>
          </View>
          <View className="h-[5px] overflow-hidden rounded-pill bg-surface-3">
            <View
              className="h-full rounded-pill bg-grant"
              style={{ width: `${level.progressPercent}%` }}
            />
          </View>
          <Text className="font-medium text-caption text-muted">
            {level.remaining === undefined
              ? t.profile.maxLevel
              : t.profile.toNextLevel(formatNumber(level.remaining), t.levels[level.index + 1])}
          </Text>
        </View>

        <View className="flex-1 overflow-hidden rounded-md border-[1.5px] border-dashed border-brand bg-brand-tint">
          <View className="min-h-[46px] flex-1 flex-row items-center justify-center gap-[6px] rounded-b-md bg-surface-2">
            <Icon name="flame" size={20} strokeWidth={2} className="text-job" />
            <Text className="font-extrabold text-[18px] leading-[24px] text-job-ink">
              {data.checkIns.length}
            </Text>
          </View>
          <Text className="p-2 text-center font-semibold text-caption text-brand-ink">
            {t.profile.visited(data.checkIns.length)}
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
