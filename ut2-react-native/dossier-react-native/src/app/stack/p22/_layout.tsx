import { Stack } from 'expo-router';

export default function LayoutP22() {
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: 'center',
        headerStyle: { backgroundColor: '#216c76' },
        headerTintColor: '#fff',
        headerBackVisible: false,
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Jorge Hernández' }} />
      <Stack.Screen name="segunda" options={{ title: 'Segunda Pantalla' }} />
    </Stack>
  );
}
