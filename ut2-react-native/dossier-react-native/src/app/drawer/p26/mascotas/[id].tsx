import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MascotaDetalle from '../../../../components/MascotaDetalle';
import { MASCOTAS } from '../../../../data/mascotas';

export default function DetalleMascotaScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const mascota = MASCOTAS.find(m => m.id === id);

  if (!mascota) {
    return (
      <View style={styles.contenedor}>
        <Text style={styles.error}>No se encontró la mascota solicitada.</Text>
        <TouchableOpacity style={styles.botonVolver} onPress={() => router.back()}>
          <Text style={styles.textoBoton}>Volver al listado</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.contenedor}>
      <MascotaDetalle mascota={mascota} />

      <TouchableOpacity style={styles.botonVolver} onPress={() => router.back()}>
        <Text style={styles.textoBoton}>Volver al listado</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#fff8e1',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 18,
  },
  error: {
    fontSize: 16,
    color: '#c62828',
    fontWeight: 'bold',
  },
  botonVolver: {
    backgroundColor: '#ef6c00',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 25,
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
