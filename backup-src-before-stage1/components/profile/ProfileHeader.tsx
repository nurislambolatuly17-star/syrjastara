import { Text, View } from 'react-native';

import type { ProfileUser } from '@/types/profile';

export function ProfileHeader({ user }: { user: ProfileUser }) {
  return (
    <View className="flex-row items-center gap-3">
      <View className="h-[62px] w-[62px] items-center justify-center rounded-pill border-[3px] border-silver bg-surface-2">
        <Text className="font-bold text-[19px] leading-[25px] text-ink">{user.initials}</Text>
      </View>
      <View className="flex-1">
        <Text className="font-bold text-[19px] leading-[25px] text-ink">{user.name}</Text>
        <Text className="font-medium text-callout text-muted">
          {user.status} · {user.city}
        </Text>
      </View>
    </View>
  );
}
