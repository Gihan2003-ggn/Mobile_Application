import { Stack } from 'expo-router';
import { c } from '../../constants/theme';

export default function CustomerLayout() {
  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: c.bg }, headerTintColor: c.text }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="movie/[id]" options={{ title: 'Movie details' }} />
      <Stack.Screen name="list/[id]" options={{ title: 'List' }} />
    </Stack>
  );
}
