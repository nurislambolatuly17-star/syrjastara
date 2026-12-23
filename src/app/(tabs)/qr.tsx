import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { BackHandler, Pressable, ScrollView, Share, Text, Vibration, View } from 'react-native';
import { useFocusEffect, useLocalSearchParams, useNavigation, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SystemBars } from '@/components/navigation/SystemBars';
import { QrMatrix } from '@/components/qr/QrMatrix';
import { ScanView } from '@/components/qr/ScanView';
import { CheckInSheet } from '@/components/sheets/CheckInSheet';
import { EnterCodeSheet } from '@/components/sheets/EnterCodeSheet';
import { InfoSheet } from '@/components/sheets/InfoSheet';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { GroupLabel, ListGroup, ListRow } from '@/components/ui/ListRow';
import { useOverlay } from '@/components/ui/Overlay';
import { Segmented } from '@/components/ui/Segmented';
import { Tag } from '@/components/ui/Tag';
import { useAppData } from '@/hooks/useAppData';
import { useAccount } from '@/hooks/useAuth';
import { useScreenFocused } from '@/hooks/useScreenFocused';
import { useT } from '@/i18n';
import { getItem } from '@/services/catalog';
import { formatMoment } from '@/services/dates';
import { getInitials } from '@/services/format';
import { createQrMatrix } from '@/services/qrMatrix';

type QrMode = 'code' | 'scan';

const HIDDEN_TAB_BAR = { display: 'none' } as const;
const VIBRATION_MS = 200;
/** Камера присылает один код много раз в секунду: повтор ошибки пропускаем. */
const SAME_CODE_PAUSE_MS = 3000;

function MyCode() {
  const t = useT();
  const { name, participantId } = useAccount();
  const { data } = useAppData();
  const { toast } = useOverlay();
  const matrix = useMemo(() => createQrMatrix(participantId), [participantId]);
  const share = () => {
    Share.share({ message: t.qr.shareMessage(participantId) }).catch(() =>
      toast(t.common.shareFailed, 'error'),
    );
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="flex-1"
      contentContainerClassName="px-4 pb-4 pt-4"
    >
      <View className="gap-[14px] rounded-xl border border-border bg-surface p-[21px]">
        <View className="flex-row items-center gap-3">
          <View className="h-11 w-11 items-center justify-center rounded-pill bg-brand-tint">
            <Text className="font-bold text-body text-brand-ink">{getInitials(name)}</Text>
          </View>
          <View className="flex-1">
            <Text className="font-semibold text-body text-ink">{name}</Text>
            <Text className="font-medium text-caption text-muted">ID {participantId}</Text>
          </View>
          <Tag label={t.qr.active} tone="brand" />
        </View>

        {/* Поле всегда белое, код всегда тёмный: иначе сканеры его не читают. */}
        <View
          accessible
          accessibilityRole="image"
          accessibilityLabel={t.qr.codeLabel(participantId)}
          className="h-[228px] w-[228px] items-center justify-center self-center rounded-lg border border-border bg-white"
        >
          <QrMatrix matrix={matrix} size={184} className="text-night" />
        </View>

        <Text className="text-center font-sans text-callout text-muted">{t.qr.hint}</Text>
        <Button icon="share" label={t.common.share} onPress={share} />
      </View>

      <View className="pt-6">
        <GroupLabel>{t.qr.history}</GroupLabel>
        <ListGroup>
          {data.checkIns.length === 0 && (
            <ListRow
              icon="scan"
              title={t.qr.historyEmptyTitle}
              subtitle={t.qr.historyEmptyBody}
            />
          )}
          {data.checkIns.map(({ itemId, at }) => (
            <ListRow
              key={itemId}
              icon="calendar"
              title={getItem(itemId)?.title ?? itemId}
              subtitle={formatMoment(at, t)}
              trailing={<Tag label={t.qr.checked} tone="brand" />}
            />
          ))}
        </ListGroup>
      </View>
    </ScrollView>
  );
}

export default function QrScreen() {
  const t = useT();
  const router = useRouter();
  const navigation = useNavigation();
  const params = useLocalSearchParams<{ mode?: QrMode }>();
  const { checkIn } = useAppData();
  const { openSheet, toast } = useOverlay();
  const [mode, setMode] = useState<QrMode>('code');
  const focused = useScreenFocused();
  const [torch, setTorch] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const lastScan = useRef({ code: '', at: 0 });
  const scanning = mode === 'scan';

  const changeMode = useCallback((next: QrMode) => {
    setTorch(false);
    setMode(next);
  }, []);

  // Режим можно выбрать из другого раздела: /qr?mode=scan.
  const requested = params.mode;
  useEffect(() => {
    if (requested === undefined) return;
    changeMode(requested === 'scan' ? 'scan' : 'code');
    router.setParams({ mode: undefined });
  }, [requested, changeMode, router]);

  useLayoutEffect(() => {
    navigation.setOptions({ tabBarStyle: scanning ? HIDDEN_TAB_BAR : undefined });
  }, [navigation, scanning]);

  useFocusEffect(
    useCallback(() => () => setTorch(false), []),
  );

  // Системная кнопка «Назад» закрывает сканер, а не приложение.
  useEffect(() => {
    if (!scanning || !focused || sheetOpen) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      changeMode('code');
      return true;
    });
    return () => subscription.remove();
  }, [scanning, focused, sheetOpen, changeMode]);

  /** Возвращает текст ошибки или null, если отметка засчитана. */
  const submitCode = (code: string): string | null => {
    const result = checkIn(code);
    if (result.status !== 'ok') return t.qr.errors[result.status];
    Vibration.vibrate(VIBRATION_MS);
    changeMode('code');
    openSheet(<CheckInSheet item={result.item} at={new Date().toISOString()} />);
    return null;
  };

  const onScan = (code: string) => {
    const now = Date.now();
    if (code === lastScan.current.code && now - lastScan.current.at < SAME_CODE_PAUSE_MS) return;
    lastScan.current = { code, at: now };
    const error = submitCode(code);
    if (error !== null) toast(error, 'error');
  };

  const enterCode = () => {
    setTorch(false);
    setSheetOpen(true);
    openSheet(<EnterCodeSheet onSubmit={submitCode} />, () => setSheetOpen(false));
  };

  return (
    <SafeAreaView
      edges={scanning ? ['top', 'bottom'] : ['top']}
      className={`flex-1 ${scanning ? 'bg-night' : 'bg-bg'}`}
    >
      {scanning && focused && <SystemBars onDark />}
      <View className="h-[52px] flex-row items-center justify-between px-3">
        {scanning ? (
          <Pressable
            onPress={() => changeMode('code')}
            accessibilityRole="button"
            accessibilityLabel={t.qr.closeScanner}
            className="h-11 w-11 items-center justify-center"
          >
            <View className="absolute inset-0 rounded-pill bg-on-night opacity-15" />
            <Icon name="x" size={22} className="text-on-night" />
          </Pressable>
        ) : (
          <View className="h-11 w-11" />
        )}
        <Text className={`font-bold text-headline ${scanning ? 'text-on-night' : 'text-ink'}`}>
          {scanning ? t.qr.scanTitle : t.qr.title}
        </Text>
        {scanning ? (
          <Pressable
            onPress={() => setTorch(!torch)}
            accessibilityRole="button"
            accessibilityLabel={torch ? t.qr.torchOff : t.qr.torchOn}
            accessibilityState={{ selected: torch }}
            className="h-11 w-11 items-center justify-center"
          >
            <View
              className={`absolute inset-0 rounded-pill ${
                torch ? 'bg-brand-vivid' : 'bg-on-night opacity-15'
              }`}
            />
            <Icon name="zap" size={22} className={torch ? 'text-night' : 'text-on-night'} />
          </Pressable>
        ) : (
          <Pressable
            onPress={() =>
              openSheet(<InfoSheet icon="scan" title={t.qr.help} paragraphs={t.qr.helpBody} />)
            }
            accessibilityRole="button"
            accessibilityLabel={t.qr.help}
            className="h-11 w-11 items-center justify-center"
          >
            <Icon name="help" size={22} className="text-ink" />
          </Pressable>
        )}
      </View>
      <View className="px-4 pt-1">
        <Segmented
          options={[
            { value: 'code', label: t.qr.myCode },
            { value: 'scan', label: t.qr.scan },
          ]}
          value={mode}
          onChange={changeMode}
          tone="plain"
        />
      </View>
      {!scanning && <MyCode />}
      {scanning && focused && (
        <ScanView
          torch={torch}
          scanning={!sheetOpen}
          onScan={onScan}
          onEnterCode={enterCode}
        />
      )}
    </SafeAreaView>
  );
}
