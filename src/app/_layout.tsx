import '../global.css';

import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import {
  Onest_400Regular,
  Onest_500Medium,
  Onest_600SemiBold,
  Onest_700Bold,
  Onest_800ExtraBold,
  useFonts,
} from '@expo-google-fonts/onest';

import { SystemBars } from '@/components/navigation/SystemBars';
import { OverlayProvider } from '@/components/ui/Overlay';
import { AppDataProvider, useAppData } from '@/hooks/useAppData';
import { ThemeProvider, useAppTheme, useStoredTheme } from '@/hooks/useAppTheme';
import { AuthProvider, useAuth } from '@/hooks/useAuth';

// Держим нативный splash screen, пока не готовы шрифты, тема и сессия: иначе при
// запуске мелькнут системный шрифт, чужая тема или экран входа.
SplashScreen.preventAutoHideAsync().catch(() => undefined);

function RootNavigator() {
  const { mode } = useAppTheme();
  const { account, ready: authReady } = useAuth();
  const { ready: dataReady } = useAppData();
  const signedIn = account !== null && dataReady;
  // Становится true один раз: при входе навигатор не пропадает, пока грузятся данные.
  const [started, setStarted] = useState(false);
  if (!started && authReady && (account === null || dataReady)) setStarted(true);

  useEffect(() => {
    if (started) SplashScreen.hideAsync().catch(() => undefined);
  }, [started]);

  return (
    <>
      <SystemBars onDark={mode === 'dark'} />
      {started && (
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={signedIn}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="events" />
            <Stack.Screen name="item/[id]" />
            <Stack.Screen name="applications" />
            <Stack.Screen name="favorites" />
          </Stack.Protected>
          <Stack.Protected guard={!signedIn}>
            <Stack.Screen name="(auth)/login" />
          </Stack.Protected>
        </Stack>
      )}
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Onest_400Regular,
    Onest_500Medium,
    Onest_600SemiBold,
    Onest_700Bold,
    Onest_800ExtraBold,
  });
  const theme = useStoredTheme();

  if (!theme.ready || (!fontsLoaded && fontError === null)) return null;

  return (
    <ThemeProvider value={theme}>
      <AuthProvider>
        <AppDataProvider>
          <OverlayProvider>
            <RootNavigator />
          </OverlayProvider>
        </AppDataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
