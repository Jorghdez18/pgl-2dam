import { Stack } from 'expo-router';

export default function LayoutStackP28() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#d32f2f' },
        headerTintColor: '#ffffff',
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Pokédex (Práctica 28)' }} />
      <Stack.Screen name="[id]" options={{ title: 'Detalle Pokémon' }} />
    </Stack>
  );
}
