import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useState } from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type EstadoPermiso = 'pendiente' | 'concedido' | 'denegado';

export default function Practica29Screen() {
  const [estadoPermiso, setEstadoPermiso] = useState<EstadoPermiso>('pendiente');
  const [coordenadas, setCoordenadas] = useState<{
    latitud: number;
    longitud: number;
  } | null>(null);
  const [cargando, setCargando] = useState(false);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  const solicitarPermiso = async () => {
    setMensajeError(null);
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status === 'granted') {
      setEstadoPermiso('concedido');
    } else {
      setEstadoPermiso('denegado');
      setCoordenadas(null);
      setMensajeError(
        'Permiso de ubicación rechazado. Actívalo en los ajustes del dispositivo para obtener tus coordenadas.'
      );
    }
  };

  const obtenerUbicacion = async () => {
    setMensajeError(null);

    const permisoActual = await Location.getForegroundPermissionsAsync();
    if (permisoActual.status !== 'granted') {
      setEstadoPermiso('denegado');
      setMensajeError(
        'No tienes permiso de ubicación concedido. Pulsa primero «Solicitar permiso».'
      );
      return;
    }

    setEstadoPermiso('concedido');

    try {
      setCargando(true);
      const posicion = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setCoordenadas({
        latitud: posicion.coords.latitude,
        longitud: posicion.coords.longitude,
      });
    } catch (error) {
      setCoordenadas(null);
      setMensajeError(
        'No se pudo obtener la posición actual. Comprueba que el GPS esté activado o define una ubicación simulada.'
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <SafeAreaView style={styles.contenedor}>
      <Text style={styles.titulo}>Práctica 29: Geolocalización</Text>

      <View style={styles.tarjeta}>
        <Ionicons name="location-outline" size={56} color="#1565c0" />

        <View style={styles.cajaEstadoPermiso}>
          <Text style={styles.etiquetaEstado}>Estado del permiso:</Text>
          <Text
            style={[
              styles.valorEstado,
              estadoPermiso === 'concedido' && styles.textoVerde,
              estadoPermiso === 'denegado' && styles.textoRojo,
            ]}
          >
            {estadoPermiso === 'concedido'
              ? 'Concedido'
              : estadoPermiso === 'denegado'
              ? 'Rechazado'
              : 'Sin solicitar'}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.botonPermiso}
          onPress={solicitarPermiso}
        >
          <Ionicons name="shield-checkmark-outline" size={20} color="#ffffff" />
          <Text style={styles.textoBoton}>Solicitar permiso</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botonUbicacion}
          onPress={obtenerUbicacion}
          disabled={cargando}
        >
          <Ionicons name="navigate-outline" size={20} color="#ffffff" />
          <Text style={styles.textoBoton}>Obtener coordenadas</Text>
        </TouchableOpacity>

        {cargando && (
          <View style={styles.cajaCarga}>
            <ActivityIndicator size="small" color="#1565c0" />
            <Text style={styles.textoCarga}>Obteniendo posición...</Text>
          </View>
        )}

        {mensajeError && (
          <View style={styles.cajaError}>
            <Ionicons name="alert-circle-outline" size={22} color="#c62828" />
            <Text style={styles.textoError}>{mensajeError}</Text>
          </View>
        )}

        {coordenadas && !cargando && (
          <View style={styles.cajaCoordenadas}>
            <Text style={styles.tituloCoordenadas}>Ubicación Actual</Text>
            <Text style={styles.datoCoordenada}>
              Latitud: {coordenadas.latitud.toFixed(6)}
            </Text>
            <Text style={styles.datoCoordenada}>
              Longitud: {coordenadas.longitud.toFixed(6)}
            </Text>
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
    fontSize: 22,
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
  cajaEstadoPermiso: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#f5f5f5',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  etiquetaEstado: {
    fontSize: 15,
    color: '#424242',
    fontWeight: '600',
  },
  valorEstado: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#757575',
  },
  textoVerde: {
    color: '#2e7d32',
  },
  textoRojo: {
    color: '#c62828',
  },
  botonPermiso: {
    backgroundColor: '#00838f',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
  },
  botonUbicacion: {
    backgroundColor: '#1565c0',
    paddingVertical: 12,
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
  cajaCarga: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  textoCarga: {
    fontSize: 14,
    color: '#616161',
  },
  cajaError: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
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
  cajaCoordenadas: {
    backgroundColor: '#e3f2fd',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#90caf9',
    width: '100%',
    alignItems: 'center',
    gap: 4,
  },
  tituloCoordenadas: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0d47a1',
    marginBottom: 4,
  },
  datoCoordenada: {
    fontSize: 16,
    color: '#212121',
    fontWeight: '600',
  },
});
