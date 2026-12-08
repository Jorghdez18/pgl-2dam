import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type RegistroUbicacion = {
  id: string;
  latitud: number;
  longitud: number;
  timestamp: string;
};

const CLAVE_STORAGE = '@historial_ubicaciones_p30';

export default function Practica30Screen() {
  const [cargando, setCargando] = useState(false);
  const [mensajeConfirmacion, setMensajeConfirmacion] = useState<string | null>(null);
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [historial, setHistorial] = useState<RegistroUbicacion[]>([]);
  const [mostrarHistorial, setMostrarHistorial] = useState(false);

  const obtenerYGuardarUbicacion = async () => {
    setMensajeError(null);
    setMensajeConfirmacion(null);

    try {
      setCargando(true);
      const permiso = await Location.requestForegroundPermissionsAsync();

      if (permiso.status !== 'granted') {
        setMensajeError(
          'Permiso de ubicación denegado. Actívalo para poder guardar tus coordenadas.'
        );
        return;
      }

      const posicion = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const ahora = new Date();
      const nuevoRegistro: RegistroUbicacion = {
        id: String(Date.now()),
        latitud: posicion.coords.latitude,
        longitud: posicion.coords.longitude,
        timestamp: ahora.toLocaleString('es-ES'),
      };

      const textoPrevio = await AsyncStorage.getItem(CLAVE_STORAGE);
      const listaActual: RegistroUbicacion[] = textoPrevio
        ? JSON.parse(textoPrevio)
        : [];

      const listaActualizada = [nuevoRegistro, ...listaActual];
      await AsyncStorage.setItem(CLAVE_STORAGE, JSON.stringify(listaActualizada));

      setMensajeConfirmacion(
        `Posición guardada: Lat ${nuevoRegistro.latitud.toFixed(5)}, Lon ${nuevoRegistro.longitud.toFixed(5)} (${nuevoRegistro.timestamp})`
      );

      if (mostrarHistorial) {
        setHistorial(listaActualizada);
      }
    } catch (error) {
      setMensajeError(
        'No se pudo obtener o guardar la ubicación. Comprueba que el GPS esté activado.'
      );
    } finally {
      setCargando(false);
    }
  };

  const cargarHistorial = async () => {
    setMensajeError(null);
    try {
      const textoGuardado = await AsyncStorage.getItem(CLAVE_STORAGE);
      const lista: RegistroUbicacion[] = textoGuardado
        ? JSON.parse(textoGuardado)
        : [];
      setHistorial(lista);
      setMostrarHistorial(true);
    } catch (error) {
      setMensajeError('Error al leer el historial de AsyncStorage.');
    }
  };

  const limpiarHistorial = async () => {
    try {
      await AsyncStorage.removeItem(CLAVE_STORAGE);
      setHistorial([]);
      setMensajeConfirmacion('Historial eliminado correctamente.');
    } catch (error) {
      setMensajeError('No se pudo limpiar el historial.');
    }
  };

  return (
    <SafeAreaView style={styles.contenedor}>
      <Text style={styles.titulo}>Práctica 30: Historial de Ubicaciones</Text>

      <View style={styles.panelControles}>
        <TouchableOpacity
          style={styles.botonPrimario}
          onPress={obtenerYGuardarUbicacion}
          disabled={cargando}
        >
          <Ionicons name="location-outline" size={20} color="#ffffff" />
          <Text style={styles.textoBoton}>Obtener y guardar ubicación</Text>
        </TouchableOpacity>

        <View style={styles.filaSecundaria}>
          <TouchableOpacity
            style={styles.botonHistorial}
            onPress={cargarHistorial}
          >
            <Ionicons name="time-outline" size={20} color="#ffffff" />
            <Text style={styles.textoBoton}>Historial</Text>
          </TouchableOpacity>

          {mostrarHistorial && historial.length > 0 && (
            <TouchableOpacity
              style={styles.botonBorrar}
              onPress={limpiarHistorial}
            >
              <Ionicons name="trash-outline" size={20} color="#ffffff" />
            </TouchableOpacity>
          )}
        </View>

        {cargando && (
          <View style={styles.cajaCarga}>
            <ActivityIndicator size="small" color="#1565c0" />
            <Text style={styles.textoCarga}>Obteniendo y guardando posición...</Text>
          </View>
        )}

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

      {mostrarHistorial && (
        <View style={styles.seccionHistorial}>
          <Text style={styles.subtituloHistorial}>
            Ubicaciones guardadas ({historial.length})
          </Text>

          <FlatList
            data={historial}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.lista}
            renderItem={({ item, index }) => (
              <View style={styles.tarjetaRegistro}>
                <View style={styles.cabeceraRegistro}>
                  <Text style={styles.indiceRegistro}>
                    Registro #{historial.length - index}
                  </Text>
                  <Text style={styles.fechaRegistro}>{item.timestamp}</Text>
                </View>
                <Text style={styles.coordenadasRegistro}>
                  Latitud: {item.latitud.toFixed(6)} · Longitud: {item.longitud.toFixed(6)}
                </Text>
              </View>
            )}
            ListEmptyComponent={
              <Text style={styles.textoVacio}>
                Aún no hay ubicaciones almacenadas en AsyncStorage.
              </Text>
            }
          />
        </View>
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
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#212121',
    marginBottom: 14,
  },
  panelControles: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 16,
    gap: 10,
    elevation: 2,
  },
  botonPrimario: {
    backgroundColor: '#1565c0',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  filaSecundaria: {
    flexDirection: 'row',
    gap: 10,
  },
  botonHistorial: {
    flex: 1,
    backgroundColor: '#00838f',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  botonBorrar: {
    backgroundColor: '#c62828',
    paddingHorizontal: 16,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  cajaCarga: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 4,
  },
  textoCarga: {
    fontSize: 14,
    color: '#616161',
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
  },
  textoConfirmacion: {
    flex: 1,
    fontSize: 13,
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
  },
  textoError: {
    flex: 1,
    fontSize: 13,
    color: '#c62828',
    fontWeight: '500',
  },
  seccionHistorial: {
    flex: 1,
    marginTop: 14,
  },
  subtituloHistorial: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#37474f',
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  lista: {
    gap: 8,
    paddingBottom: 20,
  },
  tarjetaRegistro: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    gap: 4,
  },
  cabeceraRegistro: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  indiceRegistro: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1565c0',
  },
  fechaRegistro: {
    fontSize: 12,
    color: '#757575',
  },
  coordenadasRegistro: {
    fontSize: 14,
    color: '#212121',
    fontWeight: '500',
  },
  textoVacio: {
    textAlign: 'center',
    color: '#757575',
    fontSize: 14,
    marginTop: 24,
  },
});
