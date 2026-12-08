import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Ionicons name="person-circle-outline" size={76} color="#1565c0" />
        <Text style={styles.titulo}>Acerca del Alumno</Text>

        <View style={styles.cajaDatos}>
          <Text style={styles.dato}>
            <Text style={styles.negrita}>Nombre:</Text> Jorge Hernández
          </Text>
          <Text style={styles.dato}>
            <Text style={styles.negrita}>Curso:</Text> 2º DAM
          </Text>
          <Text style={styles.dato}>
            <Text style={styles.negrita}>Módulo:</Text> Programación Multimedia y Dispositivos Móviles
          </Text>
          <Text style={styles.dato}>
            <Text style={styles.negrita}>Proyecto:</Text> Dossier React Native con Expo Router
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
    gap: 14,
    width: '100%',
    elevation: 2,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0d47a1',
  },
  cajaDatos: {
    width: '100%',
    backgroundColor: '#f5f5f5',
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
    color: '#1565c0',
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
