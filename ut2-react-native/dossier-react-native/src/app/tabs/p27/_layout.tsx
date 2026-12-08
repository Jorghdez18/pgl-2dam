import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function LayoutTabsP27() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#1565c0',
        tabBarInactiveTintColor: '#757575',
        headerStyle: { backgroundColor: '#1565c0' },
        headerTintColor: '#ffffff',
      }}
    >
      <Tabs.Screen
        name="seccion"
        options={{
          title: 'Sección',
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="layers-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
