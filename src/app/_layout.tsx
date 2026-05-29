import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { AuthProvider } from '@/stores/auth-store';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AuthProvider>
        <AnimatedSplashOverlay />
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: colorScheme === 'dark' ? '#211D1A' : '#F7F3EE',
            },
            headerTintColor: colorScheme === 'dark' ? '#FFF7F0' : '#2A2522',
            headerTitleStyle: {
              fontWeight: '600',
            },
            contentStyle: {
              backgroundColor: colorScheme === 'dark' ? '#211D1A' : '#F7F3EE',
            },
          }}>
          <Stack.Screen name="index" options={{ title: 'Fate Insight' }} />
          <Stack.Screen name="login" options={{ title: '登录' }} />
          <Stack.Screen name="bazi" options={{ title: '八字排盘' }} />
          <Stack.Screen name="chat" options={{ title: 'AI 解读' }} />
          <Stack.Screen name="profile" options={{ title: '我的' }} />
        </Stack>
      </AuthProvider>
    </ThemeProvider>
  );
}
