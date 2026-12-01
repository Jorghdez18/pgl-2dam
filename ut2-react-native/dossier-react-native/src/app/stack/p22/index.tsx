import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function PrimeraScreenP22() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Práctica 22: Cabecera Personalizada</Text>
        <Text style={styles.descripcion}>
          Observa la cabecera superior con color personalizado, título centrado en blanco y sin flecha visual de retroceso.
        </Text>

        <TouchableOpacity
          style={styles.botonPrimario}
          onPress={() => router.push('/stack/p22/segunda')}
        >
          <Text style={styles.textoBoton}>Ir a segunda pantalla</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botonSecundario}
          onPress={() => router.back()}
        >
          <Text style={styles.textoBoton}>Volver al índice</Text>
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#216c76',
    textAlign: 'center',
  },
  descripcion: {
    fontSize: 15,
    color: '#424242',
    textAlign: 'center',
  },
  botonPrimario: {
    backgroundColor: '#216c76',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 25,
    marginTop: 6,
  },
  botonSecundario: {
    backgroundColor: '#757575',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 25,
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
