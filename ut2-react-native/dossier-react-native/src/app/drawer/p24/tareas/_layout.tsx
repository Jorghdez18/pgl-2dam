import { Ionicons } from '@expo/vector-icons';
import { Stack, useNavigation } from 'expo-router';
import { TouchableOpacity } from 'react-native';

export default function LayoutStackTareasP24() {
  const navigation = useNavigation<any>();

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Mis Tareas (Drawer)',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.openDrawer()}
              style={{ marginRight: 16 }}
            >
              <Ionicons name="menu" size={26} color="#212121" />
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
