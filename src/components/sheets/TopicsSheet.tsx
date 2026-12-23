import { Pressable, Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { useOverlay } from '@/components/ui/Overlay';
import { SheetHeader } from '@/components/ui/SheetHeader';
import { useAppData } from '@/hooks/useAppData';
import { useT } from '@/i18n';
import { topics } from '@/services/catalog';

export function TopicsSheet() {
  const t = useT();
  const { closeSheet } = useOverlay();
  const { data, toggleTopic } = useAppData();
  return (
    <View>
      <SheetHeader title={t.home.manageTitle} body={t.home.manageBody} />
      <View className="gap-2">
        {topics.map((topic) => {
          const active = data.topics.includes(topic.id);
          return (
            <Pressable
              key={topic.id}
              onPress={() => toggleTopic(topic.id)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: active }}
              className={`h-[52px] flex-row items-center justify-between rounded-md border-[1.5px] px-4 ${
                active ? 'border-brand bg-brand-tint' : 'border-border bg-surface'
              }`}
            >
              <Text
                className={`font-semibold text-row ${active ? 'text-brand-ink' : 'text-ink'}`}
              >
                {topic.name}
              </Text>
              {active && (
                <Icon name="check" size={20} strokeWidth={2} className="text-brand-ink" />
              )}
            </Pressable>
          );
        })}
      </View>
      <Button variant="primary" label={t.common.done} className="mt-5" onPress={closeSheet} />
    </View>
  );
}
