import { useEffect, useState } from 'react';
import { ActivityIndicator, AppState, Linking, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { useT } from '@/i18n';

const FRAME = 250;
const CORNER = 'absolute h-11 w-11 border-brand-vivid';
const FILL = { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 } as const;

function Viewfinder() {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.set(
      withRepeat(withTiming(1, { duration: 1800, easing: Easing.inOut(Easing.quad) }), -1, true),
    );
    return () => cancelAnimation(progress);
  }, [progress]);

  const lineStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: 24 + progress.get() * (FRAME - 48) }],
  }));

  return (
    <View style={{ width: FRAME, height: FRAME }}>
      <View className={`${CORNER} left-0 top-0 rounded-tl-[22px] border-l-[5px] border-t-[5px]`} />
      <View className={`${CORNER} right-0 top-0 rounded-tr-[22px] border-r-[5px] border-t-[5px]`} />
      <View className={`${CORNER} bottom-0 left-0 rounded-bl-[22px] border-b-[5px] border-l-[5px]`} />
      <View className={`${CORNER} bottom-0 right-0 rounded-br-[22px] border-b-[5px] border-r-[5px]`} />
      <Animated.View style={[{ position: 'absolute', left: 14, right: 14 }, lineStyle]}>
        <View className="h-[3px] rounded-pill bg-brand-vivid" />
      </Animated.View>
    </View>
  );
}

interface NoticeProps {
  title: string;
  body: string;
  action: { label: string; onPress: () => void };
  onEnterCode: () => void;
}

/** Вместо камеры: нет доступа или она не запустилась. Ввод кода доступен всегда. */
function Notice({ title, body, action, onEnterCode }: NoticeProps) {
  const t = useT();
  return (
    <View className="flex-1 justify-center gap-3 px-6">
      <View className="mb-1 h-16 w-16 items-center justify-center self-center">
        <View className="absolute inset-0 rounded-pill bg-on-night opacity-15" />
        <Icon name="camera" size={28} className="text-on-night" />
      </View>
      <Text className="text-center font-bold text-title-2 text-on-night">{title}</Text>
      <Text className="mb-2 text-center font-sans text-body text-silver">{body}</Text>
      <Button variant="primary" label={action.label} onPress={action.onPress} />
      <Button icon="keyboard" label={t.qr.enterCode} onPress={onEnterCode} />
    </View>
  );
}

interface ScanViewProps {
  torch: boolean;
  /** false — код временно не читаем (открыт лист). */
  scanning: boolean;
  onScan: (code: string) => void;
  onEnterCode: () => void;
}

export function ScanView({ torch, scanning, onScan, onEnterCode }: ScanViewProps) {
  const t = useT();
  const [permission, requestPermission, getPermission] = useCameraPermissions();
  const [failed, setFailed] = useState(false);
  const canAsk = permission?.canAskAgain ?? true;

  // Доступ могли включить в настройках телефона: перепроверяем при возвращении.
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') getPermission().catch(() => undefined);
    });
    return () => subscription.remove();
  }, [getPermission]);

  if (permission === null) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator className="text-on-night" />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <Notice
        title={t.qr.permissionTitle}
        body={canAsk ? t.qr.permissionBody : t.qr.permissionBlocked}
        action={
          canAsk
            ? {
                label: t.qr.permissionAllow,
                onPress: () => {
                  requestPermission().catch(() => setFailed(true));
                },
              }
            : {
                label: t.qr.openSettings,
                onPress: () => {
                  Linking.openSettings().catch(() => undefined);
                },
              }
        }
        onEnterCode={onEnterCode}
      />
    );
  }

  if (failed) {
    return (
      <Notice
        title={t.qr.scanTitle}
        body={t.qr.cameraError}
        action={{ label: t.qr.retry, onPress: () => setFailed(false) }}
        onEnterCode={onEnterCode}
      />
    );
  }

  return (
    <View className="mt-4 flex-1 overflow-hidden">
      <CameraView
        style={FILL}
        facing="back"
        enableTorch={torch}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={scanning ? ({ data }) => onScan(data) : undefined}
        onMountError={() => setFailed(true)}
      />
      <View className="flex-1 items-center justify-center" pointerEvents="none">
        <Viewfinder />
      </View>
      <View className="gap-4 px-4 pb-4 pt-4">
        <View className="absolute inset-0 bg-night opacity-80" />
        <View>
          <Text className="text-center font-semibold text-body text-on-night">{t.qr.aim}</Text>
          <Text className="mt-1 text-center font-medium text-callout text-silver">
            {t.qr.aimHint}
          </Text>
        </View>
        <Button icon="keyboard" label={t.qr.enterCode} onPress={onEnterCode} />
      </View>
    </View>
  );
}
