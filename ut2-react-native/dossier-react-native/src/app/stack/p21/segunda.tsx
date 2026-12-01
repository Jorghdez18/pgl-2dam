import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SegundaScreen() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Segunda Pantalla</Text>
        <Text style={styles.descripcion}>
          Estás en la vista intermedia del Stack de la Práctica 21.
        </Text>

        <TouchableOpacity
          style={styles.botonPrimario}
          onPress={() =>
            router.push({
              pathname: '/stack/p21/tercera',
              params: { userName: 'Visitante desde Segunda' },
            })
          }
        >
          <Text style={styles.textoBoton}>Ir a tercera pantalla</Text>
        </TouchableOpacity>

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
    backgroundColor: '#e0f7fa',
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
    color: '#006064',
  },
  descripcion: {
    fontSize: 15,
    color: '#424242',
    textAlign: 'center',
  },
  botonPrimario: {
    backgroundColor: '#1565c0',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    width: '100%',
    alignItems: 'center',
  },
  botonVolver: {
    backgroundColor: '#757575',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 25,
    width: '100%',
    alignItems: 'center',
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
