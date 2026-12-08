import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { insertarPersona, obtenerDbPersonas } from '../db/personasDb';

export default function Practica32Screen() {
  const [nombre, setNombre] = useState('');
  const [mensajeConfirmacion, setMensajeConfirmacion] = useState<string | null>(null);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  useEffect(() => {
    obtenerDbPersonas().catch(() => {
      setMensajeError('No se pudo inicializar la base de datos SQLite.');
    });
  }, []);

  const guardarPersona = async () => {
    setMensajeError(null);
    setMensajeConfirmacion(null);

    const limpio = nombre.trim();
    if (!limpio) {
      setMensajeError('Introduce un nombre válido antes de guardar.');
      return;
    }

    try {
      const nuevoId = await insertarPersona(limpio);
      setMensajeConfirmacion(
        `Persona guardada correctamente: "${limpio}" (ID asignado: ${nuevoId})`
      );
      setNombre('');
    } catch {
      setMensajeError('Error al insertar el registro en SQLite.');
    }
  };

  return (
    <SafeAreaView style={styles.contenedor}>
      <Text style={styles.titulo}>Práctica 32: Guardar Personas (SQLite)</Text>

      <View style={styles.tarjeta}>
        <Ionicons name="person-add-outline" size={50} color="#1565c0" />

        <Text style={styles.instruccion}>
          Introduce el nombre de la persona para almacenarla en la tabla local:
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Ej. Alicia, Carlos..."
          value={nombre}
          onChangeText={setNombre}
        />

        <TouchableOpacity style={styles.botonGuardar} onPress={guardarPersona}>
          <Ionicons name="save-outline" size={20} color="#ffffff" />
          <Text style={styles.textoBoton}>Guardar en SQLite</Text>
        </TouchableOpacity>

        {mensajeConfirmacion && (
          <View style={styles.cajaConfirmacion}>
            <Ionicons name="checkmark-circle-outline" size={22} color="#2e7d32" />
            <Text style={styles.textoConfirmacion}>{mensajeConfirmacion}</Text>
          </View>
        )}

        {mensajeError && (
          <View style={styles.cajaError}>
            <Ionicons name="alert-circle-outline" size={22} color="#c62828" />
            <Text style={styles.textoError}>{mensajeError}</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 21,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#212121',
    marginBottom: 16,
  },
  tarjeta: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    gap: 14,
    elevation: 2,
  },
  instruccion: {
    fontSize: 15,
    color: '#424242',
    textAlign: 'center',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#bdbdbd',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  botonGuardar: {
    backgroundColor: '#1565c0',
    paddingVertical: 13,
    paddingHorizontal: 24,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  cajaConfirmacion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#e8f5e9',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#a5d6a7',
    width: '100%',
  },
  textoConfirmacion: {
    flex: 1,
    fontSize: 14,
    color: '#1b5e20',
    fontWeight: '600',
  },
  cajaError: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#ffebee',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ef9a9a',
    width: '100%',
  },
  textoError: {
    flex: 1,
    fontSize: 14,
    color: '#c62828',
    fontWeight: '500',
  },
});
