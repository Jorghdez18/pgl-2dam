import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import {
    insertarPropietario,
    listarPropietarios,
    Propietario,
} from '../../../db/catastroDb';

export default function PropietariosScreen() {
  const [nombre, setNombre] = useState('');
  const [propietarios, setPropietarios] = useState<Propietario[]>([]);
  const [mensajeOk, setMensajeOk] = useState<string | null>(null);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  const cargarDatos = async () => {
    try {
      const lista = await listarPropietarios();
      setPropietarios(lista);
    } catch {
      setMensajeError('No se pudieron cargar las personas propietarias.');
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const guardar = async () => {
    setMensajeOk(null);
    setMensajeError(null);

    const limpio = nombre.trim();
    if (!limpio) {
      setMensajeError('Introduce el nombre de la persona propietaria.');
      return;
    }

    try {
      const id = await insertarPropietario(limpio);
      setMensajeOk(`Propietario "${limpio}" registrado con ID #${id}.`);
      setNombre('');
      await cargarDatos();
    } catch {
      setMensajeError('Error al guardar el propietario en SQLite.');
    }
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Nueva Persona Propietaria</Text>

        <View style={styles.filaInput}>
          <TextInput
            style={styles.input}
            placeholder="Ej. Ana García, Luis Pérez..."
            value={nombre}
            onChangeText={setNombre}
          />
          <TouchableOpacity style={styles.botonAgregar} onPress={guardar}>
            <Ionicons name="add" size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>

        {mensajeOk && (
          <View style={styles.cajaOk}>
            <Ionicons name="checkmark-circle-outline" size={20} color="#2e7d32" />
            <Text style={styles.textoOk}>{mensajeOk}</Text>
          </View>
        )}

        {mensajeError && (
          <View style={styles.cajaError}>
            <Ionicons name="alert-circle-outline" size={20} color="#c62828" />
            <Text style={styles.textoError}>{mensajeError}</Text>
          </View>
        )}
      </View>

      <View style={styles.cabeceraLista}>
        <Text style={styles.subtitulo}>
          Propietarios registrados ({propietarios.length})
        </Text>
        <TouchableOpacity onPress={() => router.replace('/')}>
          <Text style={styles.enlaceIndice}>Índice</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={propietarios}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <View style={styles.itemTarjeta}>
            <View style={styles.badgeId}>
              <Text style={styles.textoId}>#{item.id}</Text>
            </View>
            <Text style={styles.textoItem}>{item.nombre}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.vacio}>No hay propietarios registrados.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 14,
  },
  tarjeta: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 14,
    gap: 10,
    elevation: 2,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1565c0',
  },
  filaInput: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#bbdefb',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: '#fafafa',
  },
  botonAgregar: {
    backgroundColor: '#1565c0',
    width: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cajaOk: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#e8f5e9',
    padding: 10,
    borderRadius: 10,
  },
  textoOk: {
    flex: 1,
    color: '#1b5e20',
    fontSize: 13,
    fontWeight: '600',
  },
  cajaError: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#ffebee',
    padding: 10,
    borderRadius: 10,
  },
  textoError: {
    flex: 1,
    color: '#c62828',
    fontSize: 13,
    fontWeight: '500',
  },
  cabeceraLista: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#37474f',
  },
  enlaceIndice: {
    fontSize: 14,
    color: '#1565c0',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  lista: {
    gap: 8,
    paddingBottom: 20,
  },
  itemTarjeta: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  badgeId: {
    backgroundColor: '#1565c0',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  textoId: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  textoItem: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
  },
  vacio: {
    textAlign: 'center',
    color: '#757575',
    fontSize: 14,
    marginTop: 24,
  },
});
