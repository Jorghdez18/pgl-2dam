import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function AboutP25Screen() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Ionicons name="person-circle-outline" size={76} color="#0b776a" />
        <Text style={styles.titulo}>Acerca del Alumno (P25)</Text>

        <View style={styles.cajaDatos}>
          <Text style={styles.dato}>
            <Text style={styles.negrita}>Nombre:</Text> Jorge Hernández
          </Text>
          <Text style={styles.dato}>
            <Text style={styles.negrita}>Curso:</Text> 2º DAM
          </Text>
          <Text style={styles.dato}>
            <Text style={styles.negrita}>Observación:</Text> Menú Drawer con ancho 200 y contenido personalizado.
          </Text>
        </View>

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
    backgroundColor: '#f3f8f7',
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
    color: '#004d40',
  },
  cajaDatos: {
    width: '100%',
    backgroundColor: '#e0f2f1',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  dato: {
    fontSize: 15,
    color: '#333333',
  },
  negrita: {
    fontWeight: 'bold',
    color: '#0b776a',
  },
  botonVolver: {
    backgroundColor: '#0b776a',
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
