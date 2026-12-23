import { View } from 'react-native';

import { Button } from '@/components/ui/Button';
import type { IconName } from '@/components/ui/Icon';
import { useOverlay } from '@/components/ui/Overlay';
import { SheetHeader } from '@/components/ui/SheetHeader';
import { useT } from '@/i18n';

interface ConfirmSheetProps {
  icon: IconName;
  title: string;
  body: string;
  confirmLabel: string;
  onConfirm: () => void;
}

/** Замена системного окна подтверждения. */
export function ConfirmSheet({ icon, title, body, confirmLabel, onConfirm }: ConfirmSheetProps) {
  const t = useT();
  const { closeSheet } = useOverlay();
  return (
    <View>
      <SheetHeader icon={icon} title={title} body={body} tone="danger" />
      <View className="flex-row gap-[10px]">
        <Button label={t.common.cancel} className="flex-1" onPress={closeSheet} />
        <Button
          variant="danger"
          label={confirmLabel}
          className="flex-1"
          onPress={() => {
            closeSheet();
            onConfirm();
          }}
        />
      </View>
    </View>
  );
}
