import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { BackHandler, KeyboardAvoidingView, Pressable, ScrollView, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/ui/Icon';
import { useT } from '@/i18n';

type ToastTone = 'success' | 'error';

interface OverlayValue {
  /** Показать нижний лист. onClose срабатывает при любом закрытии. */
  openSheet: (content: ReactNode, onClose?: () => void) => void;
  closeSheet: () => void;
  toast: (message: string, tone?: ToastTone) => void;
}

const OverlayContext = createContext<OverlayValue | null>(null);
const TOAST_MS = 2600;
const HIDDEN_OFFSET = 420;

/** Лист выезжает снизу. Без Modal: тот на Android рисует свою полосу навигации. */
function Sheet({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const t = useT();
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.set(withTiming(1, { duration: 220 }));
  }, [progress]);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      onClose();
      return true;
    });
    return () => subscription.remove();
  }, [onClose]);

  const backdropStyle = useAnimatedStyle(() => ({ opacity: progress.get() * 0.6 }));
  const panelStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - progress.get()) * HIDDEN_OFFSET }],
  }));

  return (
    <View className="absolute inset-0" accessibilityViewIsModal>
      <Animated.View
        style={[{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }, backdropStyle]}
      >
        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel={t.common.close}
          className="flex-1 bg-night"
        />
      </Animated.View>
      <KeyboardAvoidingView
        behavior="padding"
        pointerEvents="box-none"
        style={{ flex: 1, justifyContent: 'flex-end' }}
      >
        <Animated.View style={[{ maxHeight: '88%' }, panelStyle]}>
          <View
            className="shrink rounded-t-xl border border-b-0 border-border bg-surface pt-[10px]"
            style={{ paddingBottom: insets.bottom + 16 }}
          >
            <View className="mb-4 h-[5px] w-10 self-center rounded-pill bg-surface-3" />
            <ScrollView
              className="grow-0"
              contentContainerClassName="px-4"
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {children}
            </ScrollView>
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </View>
  );
}

function Toast({ message, tone }: { message: string; tone: ToastTone }) {
  const insets = useSafeAreaInsets();
  const isError = tone === 'error';
  return (
    <View
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      className="absolute inset-x-4 items-center"
      style={{ top: insets.top + 68 }}
    >
      <View
        className={`max-w-full flex-row items-center gap-[10px] rounded-md border px-4 py-3 ${
          isError ? 'border-danger bg-danger-tint' : 'border-brand bg-brand-tint'
        }`}
      >
        <Icon
          name={isError ? 'alert' : 'circle-check'}
          size={20}
          className={isError ? 'text-danger-ink' : 'text-brand-ink'}
        />
        <Text
          className={`shrink font-semibold text-callout ${
            isError ? 'text-danger-ink' : 'text-brand-ink'
          }`}
        >
          {message}
        </Text>
      </View>
    </View>
  );
}

interface SheetState {
  id: number;
  content: ReactNode;
  onClose?: () => void;
}

/** Нижние листы и тосты вместо системных окон. Стоит в корне приложения. */
export function OverlayProvider({ children }: { children: ReactNode }) {
  const [sheet, setSheet] = useState<SheetState | null>(null);
  const [message, setMessage] = useState<{ text: string; tone: ToastTone } | null>(null);
  const current = useRef<SheetState | null>(null);
  const nextId = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const closeSheet = useCallback(() => {
    const closed = current.current;
    current.current = null;
    setSheet(null);
    closed?.onClose?.();
  }, []);

  const openSheet = useCallback((content: ReactNode, onClose?: () => void) => {
    const replaced = current.current;
    nextId.current += 1;
    const next = { id: nextId.current, content, onClose };
    current.current = next;
    setSheet(next);
    replaced?.onClose?.();
  }, []);

  const toast = useCallback((text: string, tone: ToastTone = 'success') => {
    if (timer.current) clearTimeout(timer.current);
    setMessage({ text, tone });
    timer.current = setTimeout(() => setMessage(null), TOAST_MS);
  }, []);

  const value = useMemo(() => ({ openSheet, closeSheet, toast }), [openSheet, closeSheet, toast]);

  return (
    <OverlayContext value={value}>
      {children}
      {sheet && (
        <Sheet key={sheet.id} onClose={closeSheet}>
          {sheet.content}
        </Sheet>
      )}
      {message && <Toast message={message.text} tone={message.tone} />}
    </OverlayContext>
  );
}

export function useOverlay(): OverlayValue {
  const value = use(OverlayContext);
  if (!value) throw new Error('useOverlay: нет OverlayProvider');
  return value;
}
