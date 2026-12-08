import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { insertarPersona, listarPersonas, Persona } from '../db/personasDb';

export default function Practica33Screen() {
  const [nombre, setNombre] = useState('');
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [cargando, setCargando] = useState(true);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  const cargarListado = async () => {
    try {
      setCargando(true);
      setMensajeError(null);
      const registros = await listarPersonas();
      setPersonas(registros);
    } catch {
      setMensajeError('No se pudieron recuperar los registros de SQLite.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarListado();
  }, []);

  const agregarPersona = async () => {
    setMensajeError(null);
    const limpio = nombre.trim();

    if (!limpio) {
      setMensajeError('Escribe un nombre para añadirlo a la base de datos.');
      return;
    }

    try {
      await insertarPersona(limpio);
      setNombre('');
      await cargarListado();
    } catch {
      setMensajeError('Error al guardar la persona en SQLite.');
    }
  };

  return (
    <SafeAreaView style={styles.contenedor}>
      <Text style={styles.titulo}>Práctica 33: Recuperar Personas</Text>

      <View style={styles.panelFormulario}>
        <View style={styles.filaInput}>
          <TextInput
            style={styles.input}
            placeholder="Nuevo nombre..."
            value={nombre}
            onChangeText={setNombre}
          />
          <TouchableOpacity style={styles.botonAgregar} onPress={agregarPersona}>
            <Ionicons name="add" size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>

        {mensajeError && (
          <Text style={styles.textoError}>{mensajeError}</Text>
        )}
      </View>

      <View style={styles.cabeceraLista}>
        <Text style={styles.subtitulo}>
          Registros en SQLite ({personas.length})
        </Text>
        <TouchableOpacity style={styles.botonRefrescar} onPress={cargarListado}>
          <Ionicons name="refresh" size={18} color="#1565c0" />
          <Text style={styles.textoRefrescar}>Actualizar</Text>
        </TouchableOpacity>
      </View>

      {cargando ? (
        <View style={styles.centrado}>
          <ActivityIndicator size="large" color="#1565c0" />
          <Text style={styles.textoEstado}>Consultando base de datos...</Text>
        </View>
      ) : (
        <FlatList
          data={personas}
          keyExtractor={item => String(item.id)}
          contentContainerStyle={styles.lista}
          renderItem={({ item }) => (
            <View style={styles.tarjetaPersona}>
              <View style={styles.badgeId}>
                <Text style={styles.textoId}>#{item.id}</Text>
              </View>
              <Text style={styles.nombrePersona}>{item.nombre}</Text>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.textoVacio}>
              No hay personas registradas todavía en la tabla.
            </Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  titulo: {
    fontSize: 21,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#212121',
    marginBottom: 14,
  },
  panelFormulario: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 14,
    gap: 8,
    elevation: 2,
  },
  filaInput: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#bdbdbd',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  botonAgregar: {
    backgroundColor: '#1565c0',
    width: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoError: {
    fontSize: 13,
    color: '#c62828',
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
  botonRefrescar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#e3f2fd',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  textoRefrescar: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1565c0',
  },
  centrado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  textoEstado: {
    fontSize: 15,
    color: '#616161',
  },
  lista: {
    gap: 8,
    paddingBottom: 20,
  },
  tarjetaPersona: {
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
  nombrePersona: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
  },
  textoVacio: {
    textAlign: 'center',
    color: '#757575',
    fontSize: 14,
    marginTop: 30,
  },
});
