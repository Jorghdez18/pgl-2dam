import { router } from 'expo-router';
import { useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function PrimeraScreen() {
  const [nombre, setNombre] = useState('Aquilino');

  const irATercera = () => {
    const usuarioFinal = nombre.trim() || 'Aquilino';
    router.push({
      pathname: '/stack/p21/tercera',
      params: { userName: usuarioFinal },
    });
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Primera Pantalla (P21)</Text>
        <Text style={styles.descripcion}>
          Introduce un nombre para enviarlo como parámetro a la tercera pantalla:
        </Text>

        <TextInput
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Nombre de usuario"
        />

        <TouchableOpacity
          style={styles.botonSecundario}
          onPress={() => router.push('/stack/p21/segunda')}
        >
          <Text style={styles.textoBoton}>Ir a segunda pantalla</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botonPrimario}
          onPress={irATercera}
        >
          <Text style={styles.textoBoton}>Ir a tercera con parámetro</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botonVolver}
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
    gap: 12,
    width: '100%',
    elevation: 2,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#212121',
  },
  descripcion: {
    fontSize: 14,
    color: '#616161',
    textAlign: 'center',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#bdbdbd',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  botonPrimario: {
    backgroundColor: '#1565c0',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    width: '100%',
    alignItems: 'center',
  },
  botonSecundario: {
    backgroundColor: '#00838f',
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
    marginTop: 4,
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
