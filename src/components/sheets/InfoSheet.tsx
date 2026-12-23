import { Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import type { IconName } from '@/components/ui/Icon';
import { useOverlay } from '@/components/ui/Overlay';
import { SheetHeader } from '@/components/ui/SheetHeader';
import { useT } from '@/i18n';

interface InfoSheetProps {
  icon: IconName;
  title: string;
  paragraphs: string[];
}

export function InfoSheet({ icon, title, paragraphs }: InfoSheetProps) {
  const t = useT();
  const { closeSheet } = useOverlay();
  return (
    <View>
      <SheetHeader icon={icon} title={title} />
      <View className="gap-3">
        {paragraphs.map((text) => (
          <Text key={text} className="font-sans text-body text-muted">
            {text}
          </Text>
        ))}
      </View>
      <Button variant="primary" label={t.common.done} className="mt-5" onPress={closeSheet} />
    </View>
  );
}
