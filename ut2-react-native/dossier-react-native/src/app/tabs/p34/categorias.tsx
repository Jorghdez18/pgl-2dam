import { Ionicons } from '@expo/vector-icons';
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
    Categoria,
    insertarCategoria,
    listarCategorias,
} from '../../../db/tiendaDb';

export default function CategoriasScreen() {
  const [nombre, setNombre] = useState('');
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [mensajeOk, setMensajeOk] = useState<string | null>(null);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  const cargarCategorias = async () => {
    try {
      const lista = await listarCategorias();
      setCategorias(lista);
    } catch {
      setMensajeError('No se pudieron recuperar las categorías.');
    }
  };

  useEffect(() => {
    cargarCategorias();
  }, []);

  const guardarCategoria = async () => {
    setMensajeOk(null);
    setMensajeError(null);

    const limpio = nombre.trim();
    if (!limpio) {
      setMensajeError('Escribe un nombre para la categoría.');
      return;
    }

    try {
      const id = await insertarCategoria(limpio);
      setMensajeOk(`Categoría "${limpio}" guardada con ID #${id}.`);
      setNombre('');
      await cargarCategorias();
    } catch {
      setMensajeError('No se pudo guardar (puede que la categoría ya exista).');
    }
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.panelFormulario}>
        <Text style={styles.titulo}>Nueva Categoría</Text>

        <View style={styles.filaInput}>
          <TextInput
            style={styles.input}
            placeholder="Ej. Lácteos, Panadería, Bebidas..."
            value={nombre}
            onChangeText={setNombre}
          />
          <TouchableOpacity style={styles.botonAgregar} onPress={guardarCategoria}>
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

      <Text style={styles.subtitulo}>
        Categorías registradas ({categorias.length})
      </Text>

      <FlatList
        data={categorias}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <View style={styles.tarjetaCategoria}>
            <View style={styles.badgeId}>
              <Text style={styles.textoId}>#{item.id}</Text>
            </View>
            <Text style={styles.nombreCategoria}>{item.nombre}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.textoVacio}>
            No hay categorías registradas todavía.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f1f8e9',
    padding: 14,
  },
  panelFormulario: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 14,
    gap: 10,
    elevation: 2,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1b5e20',
  },
  filaInput: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#c5e1a5',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: '#fafafa',
  },
  botonAgregar: {
    backgroundColor: '#2e7d32',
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
  subtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#33691e',
    marginTop: 16,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  lista: {
    gap: 8,
    paddingBottom: 20,
  },
  tarjetaCategoria: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: '#dcedc8',
  },
  badgeId: {
    backgroundColor: '#2e7d32',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  textoId: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  nombreCategoria: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
  },
  textoVacio: {
    textAlign: 'center',
    color: '#757575',
    fontSize: 14,
    marginTop: 24,
  },
});
