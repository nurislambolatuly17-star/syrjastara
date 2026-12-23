import { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { Icon, type IconName } from '@/components/ui/Icon';
import { comingSoon } from '@/services/comingSoon';

const FRAME = 250;
const CORNER = 'absolute h-11 w-11 border-brand-vivid';

function RoundAction({ icon, label }: { icon: IconName; label: string }) {
  return (
    <Pressable
      onPress={() => comingSoon(label)}
      accessibilityRole="button"
      className="w-20 items-center gap-2 active:opacity-60"
    >
      <View className="h-[52px] w-[52px] items-center justify-center">
        <View className="absolute inset-0 rounded-pill bg-on-night opacity-15" />
        <Icon name={icon} size={22} className="text-on-night" />
      </View>
      <Text className="font-semibold text-micro text-on-night">{label}</Text>
    </Pressable>
  );
}

/** Режим сканирования. Камера пока не подключена, как и в прежней версии. */
export function ScanView() {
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
    <View className="flex-1 items-center justify-between pb-6 pt-8">
      <View className="flex-1 items-center justify-center">
        <View style={{ width: FRAME, height: FRAME }}>
          <View className={`${CORNER} left-0 top-0 rounded-tl-[22px] border-l-[5px] border-t-[5px]`} />
          <View className={`${CORNER} right-0 top-0 rounded-tr-[22px] border-r-[5px] border-t-[5px]`} />
          <View className={`${CORNER} bottom-0 left-0 rounded-bl-[22px] border-b-[5px] border-l-[5px]`} />
          <View className={`${CORNER} bottom-0 right-0 rounded-br-[22px] border-b-[5px] border-r-[5px]`} />
          <Animated.View style={[{ position: 'absolute', left: 14, right: 14 }, lineStyle]}>
            <View className="h-[3px] rounded-pill bg-brand-vivid" />
          </Animated.View>
        </View>
        <Text className="mt-8 text-center font-semibold text-body text-on-night">
          Наведите камеру на QR-код
        </Text>
        <Text className="mt-1 px-8 text-center font-medium text-callout text-on-night opacity-60">
          Код мероприятия, центра или участника — распознаем автоматически
        </Text>
      </View>

      <View className="w-full flex-row items-center justify-between px-5">
        <RoundAction icon="image" label="Галерея" />
        <Pressable
          onPress={() => comingSoon('Сканирование')}
          accessibilityRole="button"
          accessibilityLabel="Сканировать"
          className="h-[76px] w-[76px] items-center justify-center rounded-pill border-4 border-on-night active:opacity-70"
        >
          <View className="h-[58px] w-[58px] rounded-pill bg-brand-vivid" />
        </Pressable>
        <RoundAction icon="pencil" label="Ввести код" />
      </View>
    </View>
  );
}
