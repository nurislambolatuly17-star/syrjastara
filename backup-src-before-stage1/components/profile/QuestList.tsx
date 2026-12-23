import { Text, View } from 'react-native';

import { Icon } from '@/components/ui/Icon';
import { GroupLabel } from '@/components/ui/ListRow';
import { CATEGORY } from '@/constants/theme';
import type { Quest } from '@/types/profile';

function QuestRow({ quest }: { quest: Quest }) {
  const style = CATEGORY[quest.category];
  return (
    <View className="gap-[10px] px-[14px] py-3">
      <View className="flex-row items-center gap-3">
        <Icon
          name={quest.completed ? 'circle-check' : quest.icon}
          size={24}
          className="text-brand"
        />
        <View className="flex-1">
          <Text className="font-semibold text-body text-ink">{quest.title}</Text>
          <Text
            className={`font-medium text-caption ${quest.completed ? 'text-brand' : 'text-muted'}`}
          >
            {quest.statusLabel}
          </Text>
        </View>
        <View className={`items-end gap-1 ${quest.completed ? 'opacity-60' : ''}`}>
          <Text className="font-bold text-label text-grant-ink">+{quest.rewardXp} XP</Text>
          <View className="flex-row items-center gap-1">
            <Icon name="flame" size={13} strokeWidth={2} className="text-job" />
            <Text className="font-bold text-label text-job-ink">+{quest.rewardCoins}</Text>
          </View>
        </View>
      </View>
      {!quest.completed && (
        <View className="ml-9 h-[5px] overflow-hidden rounded-pill bg-surface-3">
          <View
            className={`h-full rounded-pill ${style.strip}`}
            style={{ width: `${quest.progressPercent}%` }}
          />
        </View>
      )}
    </View>
  );
}

/** Квестов всегда несколько штук, экран уже прокручивается — обычный .map. */
export function QuestList({ quests }: { quests: Quest[] }) {
  return (
    <View>
      <GroupLabel>Квесты</GroupLabel>
      <View className="overflow-hidden rounded-lg border border-border bg-surface">
        {quests.map((quest, index) => (
          <View key={quest.id}>
            {index > 0 && <View className="ml-[52px] h-px bg-border" />}
            <QuestRow quest={quest} />
          </View>
        ))}
      </View>
    </View>
  );
}
