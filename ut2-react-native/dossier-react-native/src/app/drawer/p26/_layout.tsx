import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

function MenuMascotas(props: any) {
  const rutaActiva = props.state.routes[props.state.index]?.name;

  return (
    <ScrollView style={styles.menu}>
      <View style={styles.cabecera}>
        <Ionicons name="paw" size={44} color="#ef6c00" />
        <Text style={styles.tituloMenu}>Clínica Mascotas</Text>
      </View>

      <TouchableOpacity
        style={[styles.opcion, rutaActiva === 'mascotas' && styles.opcionActiva]}
        onPress={() => props.navigation.navigate('mascotas')}
      >
        <Ionicons name="list-outline" size={22} color="#ef6c00" />
        <Text style={styles.textoOpcion}>Listado de Mascotas</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.opcion, rutaActiva === 'info' && styles.opcionActiva]}
        onPress={() => props.navigation.navigate('info')}
      >
        <Ionicons name="information-circle-outline" size={22} color="#ef6c00" />
        <Text style={styles.textoOpcion}>Información</Text>
      </TouchableOpacity>

      <View style={styles.separador} />

      <TouchableOpacity
        style={styles.opcion}
        onPress={() => router.replace('/')}
      >
        <Ionicons name="home-outline" size={22} color="#616161" />
        <Text style={styles.textoOpcion}>Índice General</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

export default function LayoutDrawerP26() {
  return (
    <Drawer
      drawerContent={props => <MenuMascotas {...props} />}
      screenOptions={{
        headerTintColor: '#ffffff',
        headerStyle: { backgroundColor: '#ef6c00' },
      }}
    >
      <Drawer.Screen
        name="mascotas"
        options={{
          headerShown: false,
          drawerLabel: 'Mascotas',
          title: 'Mascotas',
        }}
      />
      <Drawer.Screen
        name="info"
        options={{
          drawerLabel: 'Información',
          title: 'Información',
        }}
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  menu: {
    flex: 1,
    backgroundColor: '#fff8e1',
    paddingTop: 40,
  },
  cabecera: {
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#ffe082',
    marginBottom: 10,
  },
  tituloMenu: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e65100',
    marginTop: 6,
  },
  opcion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginHorizontal: 8,
    borderRadius: 10,
  },
  opcionActiva: {
    backgroundColor: '#ffe082',
  },
  textoOpcion: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333333',
  },
  separador: {
    height: 1,
    backgroundColor: '#ffe082',
    marginVertical: 10,
    marginHorizontal: 12,
  },
});
