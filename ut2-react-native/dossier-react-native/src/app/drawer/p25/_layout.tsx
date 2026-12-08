import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { TareasProvider } from '../../../context/TareasContext';

function MenuLateralPersonalizado(props: any) {
  const rutaActiva = props.state.routes[props.state.index]?.name;

  return (
    <ScrollView style={styles.scrollMenu}>
      <View style={styles.cabeceraMenu}>
        <Ionicons name="person-circle" size={54} color="#0b776a" />
        <Text style={styles.nombreMenu}>Jorge Hernández</Text>
        <Text style={styles.cursoMenu}>2º DAM - Expo</Text>
      </View>

      <TouchableOpacity
        style={[styles.itemMenu, rutaActiva === 'tareas' && styles.itemActivo]}
        onPress={() => props.navigation.navigate('tareas')}
      >
        <Ionicons
          name="checkbox-outline"
          size={22}
          color={rutaActiva === 'tareas' ? '#0b776a' : '#37474f'}
        />
        <Text
          style={[
            styles.textoItem,
            rutaActiva === 'tareas' && styles.textoItemActivo,
          ]}
        >
          Tareas
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.itemMenu, rutaActiva === 'about' && styles.itemActivo]}
        onPress={() => props.navigation.navigate('about')}
      >
        <Ionicons
          name="information-circle-outline"
          size={22}
          color={rutaActiva === 'about' ? '#0b776a' : '#37474f'}
        />
        <Text
          style={[
            styles.textoItem,
            rutaActiva === 'about' && styles.textoItemActivo,
          ]}
        >
          Acerca de
        </Text>
      </TouchableOpacity>

      <View style={styles.separador} />

      <TouchableOpacity
        style={styles.itemMenu}
        onPress={() => router.replace('/')}
      >
        <Ionicons name="home-outline" size={22} color="#37474f" />
        <Text style={styles.textoItem}>Índice General</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

export default function LayoutDrawerP25() {
  return (
    <TareasProvider>
      <Drawer
        drawerContent={props => <MenuLateralPersonalizado {...props} />}
        screenOptions={{
          drawerStyle: { width: 200, backgroundColor: '#e0f2f1' },
          drawerActiveTintColor: '#0b776a',
          drawerInactiveTintColor: '#37474f',
          headerTintColor: '#ffffff',
          headerStyle: { backgroundColor: '#0b776a' },
        }}
      >
        <Drawer.Screen
          name="tareas"
          options={{
            headerShown: false,
            drawerLabel: 'Tareas',
            title: 'Tareas',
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

const styles = StyleSheet.create({
  scrollMenu: {
    flex: 1,
    backgroundColor: '#e0f2f1',
    paddingTop: 40,
  },
  cabeceraMenu: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#b2dfdb',
    marginBottom: 8,
    alignItems: 'center',
  },
  nombreMenu: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#004d40',
    marginTop: 4,
    textAlign: 'center',
  },
  cursoMenu: {
    fontSize: 12,
    color: '#00695c',
  },
  itemMenu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginHorizontal: 8,
    borderRadius: 10,
  },
  itemActivo: {
    backgroundColor: '#b2dfdb',
  },
  textoItem: {
    fontSize: 15,
    color: '#37474f',
    fontWeight: '500',
  },
  textoItemActivo: {
    color: '#0b776a',
    fontWeight: 'bold',
  },
  separador: {
    height: 1,
    backgroundColor: '#b2dfdb',
    marginVertical: 10,
    marginHorizontal: 12,
  },
});
