import { Ionicons } from '@expo/vector-icons';
import { Stack, useNavigation } from 'expo-router';
import { TouchableOpacity } from 'react-native';

export default function LayoutStackTareasP25() {
  const navigation = useNavigation<any>();

  return (
    <Stack
      screenOptions={{
        headerTintColor: '#ffffff',
        headerStyle: { backgroundColor: '#0b776a' },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Tareas (P25)',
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
        name="formulario"
        options={{ title: 'Detalle de Tarea' }}
      />
    </Stack>
  );
}
