import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SeccionPrincipalScreen() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Sección con Stack Interno</Text>
        <Text style={styles.descripcion}>
          Pulsa el botón inferior para abrir la vista de detalle dentro de esta pestaña sin afectar a la pestaña Perfil.
        </Text>

        <TouchableOpacity
          style={styles.botonPrimario}
          onPress={() => router.push('/tabs/p27/seccion/detalle')}
        >
          <Text style={styles.textoBoton}>Ver detalle</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botonSecundario}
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1565c0',
    textAlign: 'center',
  },
  descripcion: {
    fontSize: 15,
    color: '#424242',
    textAlign: 'center',
  },
  botonPrimario: {
    backgroundColor: '#1565c0',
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
