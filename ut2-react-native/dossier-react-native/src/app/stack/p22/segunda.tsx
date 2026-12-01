import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SegundaScreenP22() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Segunda Pantalla</Text>
        <Text style={styles.descripcion}>
          La flecha superior está oculta, pero puedes volver deslizando el dedo desde el borde (gesto de Android) o usando el botón inferior.
        </Text>

        <TouchableOpacity
          style={styles.botonVolver}
          onPress={() => router.back()}
        >
          <Text style={styles.textoBoton}>Volver con router.back()</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#e0f2f1',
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#004d40',
    textAlign: 'center',
  },
  descripcion: {
    fontSize: 15,
    color: '#424242',
    textAlign: 'center',
  },
  botonVolver: {
    backgroundColor: '#216c76',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 25,
    marginTop: 6,
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
