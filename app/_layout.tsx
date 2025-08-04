import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { View } from 'react-native';

import CustomHeader from '@/components/CustomHeader';
import { useColorScheme } from 'react-native'; // 👈 system theme

export default function RootLayout() {
  const systemTheme = useColorScheme(); // 'dark' or 'light'

  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) return null;

  return (
    <ThemeProvider value={systemTheme === 'dark' ? DarkTheme : DefaultTheme}>
      <View style={{ flex: 1, backgroundColor: systemTheme === 'dark' ? '#000' : '#fff' }}>
        <CustomHeader theme={systemTheme === 'dark' ? 'dark' : 'light'} />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style={systemTheme === 'dark' ? 'light' : 'dark'} />
      </View>
    </ThemeProvider>
  );
}
