import { Pressable, Text, View } from 'react-native';

import { Icon } from '@/components/ui/Icon';
import { CATEGORY } from '@/constants/theme';
import { useT } from '@/i18n';
import { formatAgo } from '@/services/dates';
import type { Notification } from '@/types/notification';

interface NotificationCardProps {
  notification: Notification;
  onPress: () => void;
}

export function NotificationCard({ notification, onPress }: NotificationCardProps) {
  const t = useT();
  const { read, category } = notification;
  const style = CATEGORY[category];
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${read ? '' : t.notifications.unread}${notification.title}. ${notification.body}`}
      className={`flex-row gap-3 border-b border-border px-4 py-[14px] ${
        read ? 'bg-surface' : 'bg-brand-tint'
      }`}
    >
      <View
        className={`h-11 w-11 items-center justify-center rounded-pill ${
          read ? style.tint : 'bg-surface'
        }`}
      >
        <Icon name={notification.icon} size={21} className={style.ink} />
      </View>
      <View className="flex-1 gap-[3px]">
        <Text className="pr-5 font-bold text-body text-ink">{notification.title}</Text>
        <Text className={`font-sans text-callout ${read ? 'text-muted' : 'text-ink opacity-80'}`}>
          {notification.body}
        </Text>
        <Text className="mt-[2px] font-semibold text-label text-muted">
          {formatAgo(notification.at, new Date(), t)}
        </Text>
      </View>
      {!read && (
        <View className="absolute right-4 top-5 h-[9px] w-[9px] rounded-pill bg-brand" />
      )}
    </Pressable>
  );
}
