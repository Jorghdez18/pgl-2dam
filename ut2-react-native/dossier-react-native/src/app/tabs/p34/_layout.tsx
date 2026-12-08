import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function LayoutTabsP34() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#2e7d32',
        tabBarInactiveTintColor: '#757575',
        headerStyle: { backgroundColor: '#2e7d32' },
        headerTintColor: '#ffffff',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Alta de Productos',
          tabBarLabel: 'Producto',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="add-circle-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="categorias"
        options={{
          title: 'Gestión de Categorías',
          tabBarLabel: 'Categorías',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="pricetags-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="consulta"
        options={{
          title: 'Catálogo Alimentario',
          tabBarLabel: 'Consultar',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="resumen"
        options={{
          title: 'Categorías y Productos',
          tabBarLabel: 'Por Categoría',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
