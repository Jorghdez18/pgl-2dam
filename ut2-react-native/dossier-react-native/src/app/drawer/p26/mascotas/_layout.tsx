import { Ionicons } from '@expo/vector-icons';
import { Stack, useNavigation } from 'expo-router';
import { TouchableOpacity } from 'react-native';

export default function LayoutStackMascotas() {
  const navigation = useNavigation<any>();

  return (
    <Stack
      screenOptions={{
        headerTintColor: '#ffffff',
        headerStyle: { backgroundColor: '#ef6c00' },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Nuestras Mascotas',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.openDrawer()}
              style={{ marginRight: 16 }}
            >
              <Ionicons name="menu" size={26} color="#ffffff" />
            </TouchableOpacity>
          ),
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{ title: 'Ficha de Mascota' }}
      />
    </Stack>
  );
}
