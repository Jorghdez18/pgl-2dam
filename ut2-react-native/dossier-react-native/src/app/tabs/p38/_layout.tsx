import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function LayoutTabsP38() {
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
        name="index"
        options={{
          title: 'Alta Propietarios',
          tabBarLabel: 'Propietarios',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-add-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="casas"
        options={{
          title: 'Registro de Casas',
          tabBarLabel: 'Casas',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="asociar"
        options={{
          title: 'Asociar N:M',
          tabBarLabel: 'Asociar',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="link-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="desvincular"
        options={{
          title: 'Eliminar Asociación',
          tabBarLabel: 'Desvincular',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="unlink-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="lote"
        options={{
          title: 'Guardado en Lote (TX)',
          tabBarLabel: 'Lote TX',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="layers-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="resumen"
        options={{
          title: 'Propietarios y Casas',
          tabBarLabel: 'Listado',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
