import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TerceraScreen() {
  const { userName } = useLocalSearchParams<{ userName?: string }>();

  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Tercera Pantalla</Text>
        <Text style={styles.saludo}>
          Hola, {userName ?? 'invitado'}
        </Text>
        <Text style={styles.descripcion}>
          Parámetro recibido correctamente mediante useLocalSearchParams().
        </Text>

        <TouchableOpacity
          style={styles.botonVolver}
          onPress={() => router.back()}
        >
          <Text style={styles.textoBoton}>Volver atrás</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#e8f5e9',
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
    color: '#1b5e20',
  },
  saludo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1565c0',
    marginVertical: 6,
  },
  descripcion: {
    fontSize: 14,
    color: '#424242',
    textAlign: 'center',
  },
  botonVolver: {
    backgroundColor: '#2e7d32',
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
