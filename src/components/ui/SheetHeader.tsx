import { Text, View } from 'react-native';

import { Icon, type IconName } from '@/components/ui/Icon';

interface SheetHeaderProps {
  title: string;
  body?: string;
  icon?: IconName;
  tone?: 'brand' | 'danger';
}

/** Шапка нижнего листа: круглая иконка, заголовок, пояснение. */
export function SheetHeader({ title, body, icon, tone = 'brand' }: SheetHeaderProps) {
  const isDanger = tone === 'danger';
  return (
    <View className="items-center pb-5">
      {icon && (
        <View
          className={`mb-3 h-16 w-16 items-center justify-center rounded-pill ${
            isDanger ? 'bg-danger-tint' : 'bg-brand-tint'
          }`}
        >
          <Icon
            name={icon}
            size={26}
            className={isDanger ? 'text-danger-ink' : 'text-brand-ink'}
          />
        </View>
      )}
      <Text accessibilityRole="header" className="text-center font-bold text-title-2 text-ink">
        {title}
      </Text>
      {body && (
        <Text className="mt-2 text-center font-sans text-body text-muted">{body}</Text>
      )}
    </View>
  );
}
