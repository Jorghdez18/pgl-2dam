import { Drawer } from 'expo-router/drawer';
import { TareasProvider } from '../../../context/TareasContext';

export default function LayoutDrawerP24() {
  return (
    <TareasProvider>
      <Drawer>
        <Drawer.Screen
          name="tareas"
          options={{
            headerShown: false,
            drawerLabel: 'Lista de Tareas',
            title: 'Lista de Tareas',
          }}
        />
        <Drawer.Screen
          name="about"
          options={{
            drawerLabel: 'Acerca de',
            title: 'Acerca de',
          }}
        />
      </Drawer>
    </TareasProvider>
  );
}
