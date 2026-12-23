import { Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { Icon, type IconName } from '@/components/ui/Icon';

interface EmptyStateProps {
  icon: IconName;
  title: string;
  body: string;
  action?: { label: string; onPress: () => void };
}

export function EmptyState({ icon, title, body, action }: EmptyStateProps) {
  return (
    <View className="mx-4 items-center rounded-lg border border-border bg-surface px-6 py-8">
      <Icon name={icon} size={28} className="text-subtle" />
      <Text className="mt-3 text-center font-bold text-headline text-ink">{title}</Text>
      <Text className="mt-1 text-center font-sans text-callout text-muted">{body}</Text>
      {action && (
        <Button size="sm" label={action.label} onPress={action.onPress} className="mt-4" />
      )}
    </View>
  );
}
