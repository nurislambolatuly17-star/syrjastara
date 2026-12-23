import { Text, View } from 'react-native';

import { useT } from '@/i18n';
import { getInitials } from '@/services/format';
import type { Account } from '@/types/user';

export function ProfileHeader({ account }: { account: Account }) {
  const t = useT();
  return (
    <View className="flex-row items-center gap-3">
      <View className="h-[62px] w-[62px] items-center justify-center rounded-pill border-[3px] border-silver bg-surface-2">
        <Text className="font-bold text-[19px] leading-[25px] text-ink">
          {getInitials(account.name)}
        </Text>
      </View>
      <View className="flex-1">
        <Text className="font-bold text-[19px] leading-[25px] text-ink">{account.name}</Text>
        <Text className="font-medium text-callout text-muted">
          {account.isDemo ? t.profile.demo : account.email}
        </Text>
        <Text className="font-medium text-callout text-muted">ID {account.participantId}</Text>
      </View>
    </View>
  );
}
