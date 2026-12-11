import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { c } from '../../../components/ui';

const tabs = [
  ['index', 'Home', 'home'],
  ['search', 'Search', 'search'],
  ['library', 'Library', 'bookmarks'],
  ['profile', 'Profile', 'person'],
] as const;

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerStyle: { backgroundColor: c.bg }, headerTintColor: c.text,
      tabBarStyle: { backgroundColor: c.card }, tabBarActiveTintColor: c.accent,
    }}>
      {tabs.map(([name, title, icon]) => (
        <Tabs.Screen key={name} name={name} options={{
          title, tabBarIcon: ({ color, size }) => <Ionicons name={icon} color={color as string} size={size} />,
        }} />
      ))}
    </Tabs>
  );
}
