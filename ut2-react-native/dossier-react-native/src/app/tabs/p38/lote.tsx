import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Casa, listarCasas, saveAtOnce } from '../../../db/catastroDb';

export default function LoteTransaccionalScreen() {
  const [casas, setCasas] = useState<Casa[]>([]);
  const [mensajeOk, setMensajeOk] = useState<string | null>(null);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  const cargarCasas = useCallback(async () => {
    try {
      const lista = await listarCasas();
      setCasas(lista);
    } catch {
      setMensajeError('No se pudo leer la tabla de casas.');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      cargarCasas();
    }, [cargarCasas])
  );

  const ejecutarLoteValido = async () => {
    setMensajeOk(null);
    setMensajeError(null);

    const loteCorrecto: Casa[] = [
      { referencia_catastral: 'TX-101', direccion: 'Av. Libertad 10, 1ºA' },
      { referencia_catastral: 'TX-102', direccion: 'Av. Libertad 10, 2ºB' },
      { referencia_catastral: 'TX-103', direccion: 'Av. Libertad 10, 3ºC' },
    ];

    try {
      await saveAtOnce(loteCorrecto);
      setMensajeOk(
        'Transacción confirmada: se han guardado las 3 casas (TX-101, TX-102 y TX-103).'
      );
      await cargarCasas();
    } catch (err: any) {
      const msg = String(err?.message || '');
      if (msg.includes('UNIQUE') || msg.includes('PRIMARY KEY')) {
        setMensajeError(
          'Transacción revertida: alguna referencia del lote (TX-101..103) ya existía en la base de datos.'
        );
      } else {
        setMensajeError('Error en la transacción: no se guardó ninguna casa.');
      }
      await cargarCasas();
    }
  };

  const ejecutarLoteConFallo = async () => {
    setMensajeOk(null);
    setMensajeError(null);

    const loteConDuplicado: Casa[] = [
      { referencia_catastral: 'TX-201', direccion: 'Calle Sol 5, Bajo' },
      { referencia_catastral: 'TX-201', direccion: 'Calle Sol 5, Duplicado' },
    ];

    try {
      await saveAtOnce(loteConDuplicado);
      setMensajeOk('Transacción completada.');
    } catch (err: any) {
      const msg = String(err?.message || '');
      if (msg.includes('UNIQUE') || msg.includes('PRIMARY KEY')) {
        setMensajeError(
          'Rollback ejecutado: referencia catastral duplicada (TX-201). Ninguna casa del lote quedó guardada.'
        );
      } else {
        setMensajeError('Error controlado: transacción revertida por completo.');
      }
    } finally {
      await cargarCasas();
    }
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Guardado Transaccional (saveAtOnce)</Text>
        <Text style={styles.subtitulo}>
          Prueba la atomicidad de SQLite: se guardan todas las casas del array o ninguna.
        </Text>

        <TouchableOpacity
          style={styles.botonValido}
          onPress={ejecutarLoteValido}
        >
          <Ionicons name="checkmark-done-outline" size={20} color="#ffffff" />
          <Text style={styles.textoBoton}>1. Ejecutar lote válido (3 casas)</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botonFallo}
          onPress={ejecutarLoteConFallo}
        >
          <Ionicons name="warning-outline" size={20} color="#ffffff" />
          <Text style={styles.textoBoton}>2. Probar error (clave duplicada)</Text>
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

      <Text style={styles.tituloLista}>
        Estado actual de la tabla casas ({casas.length})
      </Text>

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
          <Text style={styles.vacio}>No hay casas registradas en la tabla.</Text>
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
  subtitulo: {
    fontSize: 13,
    color: '#616161',
  },
  botonValido: {
    backgroundColor: '#2e7d32',
    paddingVertical: 12,
    borderRadius: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  botonFallo: {
    backgroundColor: '#d84315',
    paddingVertical: 12,
    borderRadius: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 14,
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
  tituloLista: {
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
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    gap: 2,
  },
  refTexto: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1565c0',
  },
  dirTexto: {
    fontSize: 14,
    color: '#212121',
  },
  vacio: {
    textAlign: 'center',
    color: '#757575',
    fontSize: 14,
    marginTop: 24,
  },
});
