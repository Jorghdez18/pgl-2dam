import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function PerfilTabScreen() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Ionicons name="person-circle-outline" size={76} color="#1565c0" />
        <Text style={styles.titulo}>Perfil del Usuario</Text>
        <Text style={styles.descripcion}>
          Jorge Hernández · 2º DAM. Esta pestaña mantiene su estado independiente de la pila Stack de la primera pestaña.
        </Text>

        <TouchableOpacity
          style={styles.botonVolver}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.textoBoton}>Volver al índice general</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  tarjeta: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    gap: 14,
    width: '100%',
    elevation: 2,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#212121',
  },
  descripcion: {
    fontSize: 15,
    color: '#616161',
    textAlign: 'center',
  },
  botonVolver: {
    backgroundColor: '#1565c0',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    marginTop: 6,
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
