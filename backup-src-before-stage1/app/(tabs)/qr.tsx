import { useCallback, useLayoutEffect, useState } from 'react';
import { Pressable, ScrollView, Share, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFocusEffect, useNavigation } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { QrMatrix } from '@/components/qr/QrMatrix';
import { ScanView } from '@/components/qr/ScanView';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { GroupLabel, ListGroup, ListRow } from '@/components/ui/ListRow';
import { Segmented } from '@/components/ui/Segmented';
import { comingSoon } from '@/services/comingSoon';
import { profileUser } from '@/services/mock/profile';
import { checkIns, participantId, participantQr } from '@/services/mock/qr';

type QrMode = 'code' | 'scan';

const MODES = [
  { value: 'code', label: 'Мой код' },
  { value: 'scan', label: 'Сканировать' },
] as const;

const HIDDEN_TAB_BAR = { display: 'none' } as const;

function shareCode() {
  Share.share({ message: `Мой код участника Жастар Орталығы: ${participantId}` }).catch(() =>
    comingSoon('Поделиться'),
  );
}

function CheckedBadge() {
  return (
    <View className="h-7 flex-row items-center gap-[6px] rounded-sm bg-brand-tint px-[10px]">
      <Icon name="check" size={15} strokeWidth={2} className="text-brand-ink" />
      <Text className="font-semibold text-caption text-brand-ink">Отмечен</Text>
    </View>
  );
}

function MyCode() {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="flex-1"
      contentContainerClassName="px-4 pb-4 pt-4"
    >
      <View className="gap-[14px] rounded-xl border border-border bg-surface p-[21px]">
        <View className="flex-row items-center gap-3">
          <View className="h-11 w-11 items-center justify-center rounded-pill bg-brand-tint">
            <Text className="font-bold text-body text-brand-ink">{profileUser.initials}</Text>
          </View>
          <View className="flex-1">
            <Text className="font-semibold text-body text-ink">{profileUser.name}</Text>
            <Text className="font-medium text-caption text-muted">ID {participantId}</Text>
          </View>
          <View className="h-7 justify-center rounded-sm bg-brand-tint px-[10px]">
            <Text className="font-semibold text-caption text-brand-ink">Активен</Text>
          </View>
        </View>

        {/* Поле всегда белое, код всегда тёмный: иначе сканеры его не читают. */}
        <View
          accessible
          accessibilityRole="image"
          accessibilityLabel={`QR-код участника ${participantId}`}
          className="h-[228px] w-[228px] items-center justify-center self-center rounded-lg border border-border bg-white"
        >
          <QrMatrix matrix={participantQr} size={184} className="text-night" />
        </View>

        <Text className="text-center font-sans text-callout text-muted">
          {'Покажите код организатору на\nвходе — так засчитается участие'}
        </Text>

        <View className="flex-row gap-[10px]">
          <Button
            icon="download"
            label="Сохранить"
            className="flex-1"
            onPress={() => comingSoon('Сохранить')}
          />
          <Button icon="share" label="Поделиться" className="flex-1" onPress={shareCode} />
        </View>
      </View>

      <View className="pt-6">
        <GroupLabel>Последние отметки</GroupLabel>
        <ListGroup>
          {checkIns.map((item) => (
            <ListRow
              key={item.id}
              icon="calendar"
              title={item.title}
              subtitle={item.date}
              trailing={<CheckedBadge />}
            />
          ))}
        </ListGroup>
      </View>
    </ScrollView>
  );
}

export default function QrScreen() {
  const navigation = useNavigation();
  const [mode, setMode] = useState<QrMode>('code');
  const [focused, setFocused] = useState(false);
  const scanning = mode === 'scan';

  useLayoutEffect(() => {
    navigation.setOptions({ tabBarStyle: scanning ? HIDDEN_TAB_BAR : undefined });
  }, [navigation, scanning]);

  useFocusEffect(
    useCallback(() => {
      setFocused(true);
      return () => setFocused(false);
    }, []),
  );

  return (
    <SafeAreaView
      edges={scanning ? ['top', 'bottom'] : ['top']}
      className={`flex-1 ${scanning ? 'bg-night' : 'bg-bg'}`}
    >
      {scanning && focused && <StatusBar style="light" />}
      <View className="h-[52px] flex-row items-center justify-between px-3">
        {scanning ? (
          <Pressable
            onPress={() => setMode('code')}
            accessibilityRole="button"
            accessibilityLabel="Закрыть сканер"
            className="h-11 w-11 items-center justify-center"
          >
            <View className="absolute inset-0 rounded-pill bg-on-night opacity-15" />
            <Icon name="x" size={22} className="text-on-night" />
          </Pressable>
        ) : (
          <View className="h-11 w-11" />
        )}
        <Text className={`font-bold text-headline ${scanning ? 'text-on-night' : 'text-ink'}`}>
          {scanning ? 'Сканирование' : 'QR-код'}
        </Text>
        <Pressable
          onPress={() => comingSoon(scanning ? 'Фонарик' : 'Помощь')}
          accessibilityRole="button"
          accessibilityLabel={scanning ? 'Фонарик' : 'Помощь'}
          className="h-11 w-11 items-center justify-center"
        >
          {scanning && <View className="absolute inset-0 rounded-pill bg-on-night opacity-15" />}
          <Icon
            name={scanning ? 'zap' : 'help'}
            size={22}
            className={scanning ? 'text-on-night' : 'text-ink'}
          />
        </Pressable>
      </View>
      <View className="px-4 pt-1">
        <Segmented options={MODES} value={mode} onChange={setMode} tone="plain" />
      </View>
      {scanning ? <ScanView /> : <MyCode />}
    </SafeAreaView>
  );
}
