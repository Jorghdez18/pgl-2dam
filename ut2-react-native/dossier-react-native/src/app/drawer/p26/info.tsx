import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

export default function InfoMascotasScreen() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Ionicons name="paw" size={60} color="#ef6c00" />
        <Text style={styles.titulo}>Práctica 26: Mascotas</Text>
        <Text style={styles.texto}>
          Navegación Drawer combinada con Stack y rutas dinámicas mediante identificadores ([id].tsx).
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#fff8e1',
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
    color: '#e65100',
  },
  texto: {
    fontSize: 15,
    color: '#424242',
    textAlign: 'center',
  },
});
