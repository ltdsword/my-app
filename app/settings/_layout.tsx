import { Stack } from 'expo-router';

export default function SettingsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // We use custom headers in each screen
        contentStyle: { backgroundColor: '#1C1C1E' },
      }}
    />
  );
}