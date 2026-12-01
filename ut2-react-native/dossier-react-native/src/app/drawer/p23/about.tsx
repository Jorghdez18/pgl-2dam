import { StyleSheet, Text, View } from 'react-native';

export default function DrawerAboutScreen() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Acerca de</Text>
        <Text style={styles.descripcion}>
          Segunda pantalla dentro del menú lateral Drawer en Expo Router.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  tarjeta: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    gap: 12,
    width: '100%',
    elevation: 2,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0d47a1',
  },
  descripcion: {
    fontSize: 15,
    color: '#424242',
    textAlign: 'center',
  },
});
