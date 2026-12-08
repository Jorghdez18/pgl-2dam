import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import {
    AsociacionDetalle,
    eliminarAsociacionPropietarioCasa,
    listarAsociaciones,
} from '../../../db/catastroDb';

export default function DesvincularScreen() {
  const [propietarioId, setPropietarioId] = useState('');
  const [referencia, setReferencia] = useState('');
  const [asociaciones, setAsociaciones] = useState<AsociacionDetalle[]>([]);
  const [mensajeOk, setMensajeOk] = useState<string | null>(null);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  const cargarAsociaciones = useCallback(async () => {
    try {
      const lista = await listarAsociaciones();
      setAsociaciones(lista);
    } catch {
      setMensajeError('No se pudieron cargar las asociaciones.');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      cargarAsociaciones();
    }, [cargarAsociaciones])
  );

  const eliminar = async () => {
    setMensajeOk(null);
    setMensajeError(null);

    const idNum = parseInt(propietarioId.trim(), 10);
    const refLimpia = referencia.trim().toUpperCase();

    if (isNaN(idNum) || idNum <= 0) {
      setMensajeError('Introduce un identificador de propietario válido.');
      return;
    }
    if (!refLimpia) {
      setMensajeError('Introduce la referencia catastral de la casa.');
      return;
    }

    try {
      const filasBorradas = await eliminarAsociacionPropietarioCasa(
        idNum,
        refLimpia
      );

      if (filasBorradas === 0) {
        setMensajeError(
          `No existe ninguna asociación entre el propietario #${idNum} y la casa ${refLimpia}.`
        );
      } else {
        setMensajeOk(
          `Asociación eliminada (#${idNum} ↔ ${refLimpia}). Las entidades principales siguen intactas.`
        );
        setPropietarioId('');
        setReferencia('');
        await cargarAsociaciones();
      }
    } catch {
      setMensajeError('Error al eliminar la asociación en SQLite.');
    }
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Eliminar Asociación (N:M)</Text>

        <TextInput
          style={styles.input}
          placeholder="ID del propietario (Ej. 1)"
          keyboardType="number-pad"
          value={propietarioId}
          onChangeText={setPropietarioId}
        />

        <TextInput
          style={styles.input}
          placeholder="Referencia catastral (Ej. 9872023VH5797S)"
          autoCapitalize="characters"
          value={referencia}
          onChangeText={setReferencia}
        />

        <TouchableOpacity style={styles.botonEliminar} onPress={eliminar}>
          <Ionicons name="unlink-outline" size={20} color="#ffffff" />
          <Text style={styles.textoBoton}>Eliminar Asociación</Text>
        </TouchableOpacity>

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
        Asociaciones activas ({asociaciones.length})
      </Text>

      <FlatList
        data={asociaciones}
        keyExtractor={item => `${item.propietario_id}-${item.casa_ref}`}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.itemTarjeta}
            onPress={() => {
              setPropietarioId(String(item.propietario_id));
              setReferencia(item.casa_ref);
            }}
          >
            <View style={styles.filaSuperior}>
              <Text style={styles.textoProp}>
                Propietario #{item.propietario_id}: {item.propietario_nombre}
              </Text>
            </View>
            <Text style={styles.textoCasa}>
              Casa {item.casa_ref} — {item.casa_direccion}
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.vacio}>
            No hay asociaciones registradas actualmente.
          </Text>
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
    color: '#c62828',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ffcdd2',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: '#fafafa',
  },
  botonEliminar: {
    backgroundColor: '#c62828',
    paddingVertical: 12,
    borderRadius: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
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
    color: '#37474f',
    marginTop: 16,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  lista: {
    gap: 8,
    paddingBottom: 20,
  },
  itemTarjeta: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    gap: 4,
  },
  filaSuperior: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textoProp: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1565c0',
  },
  textoCasa: {
    fontSize: 14,
    color: '#424242',
  },
  vacio: {
    textAlign: 'center',
    color: '#757575',
    fontSize: 14,
    marginTop: 24,
  },
});
