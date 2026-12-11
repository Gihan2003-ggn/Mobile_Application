import { DarkTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator } from 'react-native';
import { Provider } from 'react-redux';
import { s } from '../components/ui';
import { c } from '../constants/theme';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { store } from '../context/store';
import '../global.css';
import { useLibrarySync } from '../hooks/useLibrarySync';

function Root() {
  const { user, ready } = useAuth();
  useLibrarySync(user?.uid);
  if (!ready) return <ActivityIndicator style={s.screen} color={c.accent} />;
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!user}>
        <Stack.Screen name="customers" />
      </Stack.Protected>
      <Stack.Protected guard={!user}>
        <Stack.Screen name="index" />
        <Stack.Screen name="register" />
      </Stack.Protected>
    </Stack>
  );
}

export default function Layout() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <ThemeProvider value={DarkTheme}>
          <StatusBar style="light" />
          <Root />
        </ThemeProvider>
      </AuthProvider>
    </Provider>
  );
}
