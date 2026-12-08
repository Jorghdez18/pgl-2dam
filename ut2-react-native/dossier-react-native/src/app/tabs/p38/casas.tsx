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
import { Casa, insertarCasa, listarCasas } from '../../../db/catastroDb';

export default function CasasScreen() {
  const [referencia, setReferencia] = useState('');
  const [direccion, setDireccion] = useState('');
  const [casas, setCasas] = useState<Casa[]>([]);
  const [mensajeOk, setMensajeOk] = useState<string | null>(null);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  const cargarCasas = async () => {
    try {
      const lista = await listarCasas();
      setCasas(lista);
    } catch {
      setMensajeError('No se pudieron cargar las casas.');
    }
  };

  useEffect(() => {
    cargarCasas();
  }, []);

  const guardarCasa = async () => {
    setMensajeOk(null);
    setMensajeError(null);

    const refLimpia = referencia.trim().toUpperCase();
    const dirLimpia = direccion.trim();

    if (!refLimpia || !dirLimpia) {
      setMensajeError('Completa tanto la referencia catastral como la dirección.');
      return;
    }

    try {
      await insertarCasa(refLimpia, dirLimpia);
      setMensajeOk(`Casa con referencia "${refLimpia}" guardada.`);
      setReferencia('');
      setDireccion('');
      await cargarCasas();
    } catch {
      setMensajeError('No se pudo guardar (puede que esa referencia catastral ya exista).');
    }
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Registrar Inmueble</Text>

        <TextInput
          style={styles.input}
          placeholder="Referencia catastral (Ej. 9872023VH5797S)"
          autoCapitalize="characters"
          value={referencia}
          onChangeText={setReferencia}
        />

        <TextInput
          style={styles.input}
          placeholder="Dirección (Ej. Calle Mayor 12, 3ºB)"
          value={direccion}
          onChangeText={setDireccion}
        />

        <TouchableOpacity style={styles.botonGuardar} onPress={guardarCasa}>
          <Ionicons name="save-outline" size={20} color="#ffffff" />
          <Text style={styles.textoBoton}>Guardar Casa</Text>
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

      <Text style={styles.subtitulo}>Casas registradas ({casas.length})</Text>

      <FlatList
        data={casas}
        keyExtractor={item => item.referencia_catastral}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <View style={styles.itemTarjeta}>
            <Text style={styles.refTexto}>{item.referencia_catastral}</Text>
            <Text style={styles.dirTexto}>{item.direccion}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.vacio}>No hay casas registradas todavía.</Text>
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
  input: {
    borderWidth: 1,
    borderColor: '#bbdefb',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: '#fafafa',
  },
  botonGuardar: {
    backgroundColor: '#1565c0',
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
  refTexto: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1565c0',
  },
  dirTexto: {
    fontSize: 15,
    color: '#212121',
  },
  vacio: {
    textAlign: 'center',
    color: '#757575',
    fontSize: 14,
    marginTop: 24,
  },
});
