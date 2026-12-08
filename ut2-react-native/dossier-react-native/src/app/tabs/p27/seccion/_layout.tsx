import { Stack } from 'expo-router';

export default function LayoutStackSeccionP27() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#1565c0' },
        headerTintColor: '#ffffff',
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: 'Sección Principal' }}
      />
      <Stack.Screen
        name="detalle"
        options={{ title: 'Detalle de Sección' }}
      />
    </Stack>
  );
}
